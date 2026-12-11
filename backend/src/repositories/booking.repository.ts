// backend/src/repositories/booking.repository.ts
import { AppError, NotFoundError } from '../utils/errors';
import { prisma } from './prisma';
import { BookingWithEvent, IBookingRepository } from './interfaces';

export class PrismaBookingRepository implements IBookingRepository {
  findByIdWithEvent(id: string): Promise<BookingWithEvent | null> {
    return prisma.booking.findUnique({
      where: { id },
      include: { event: true },
    });
  }

  findByUserId(userId: string): Promise<BookingWithEvent[]> {
    return prisma.booking.findMany({
      where: { userId },
      include: { event: true },
      orderBy: { bookedAt: 'desc' },
    });
  }

  async createBookingAtomic(params: {
    userId: string;
    eventId: string;
    tickets: number;
    totalPrice: number;
  }): Promise<BookingWithEvent> {
    return prisma.$transaction(async (tx) => {
      // Atomic conditional update prevents concurrent overbooking
      const updated = await tx.event.updateMany({
        where: {
          id: params.eventId,
          seatsAvailable: { gte: params.tickets },
        },
        data: {
          seatsAvailable: { decrement: params.tickets },
        },
      });

      if (updated.count === 0) {
        throw new AppError('Not enough seats available for this event', 400);
      }

      return tx.booking.create({
        data: {
          userId: params.userId,
          eventId: params.eventId,
          tickets: params.tickets,
          totalPrice: params.totalPrice,
          status: 'CONFIRMED',
        },
        include: { event: true },
      });
    });
  }

  async cancelBookingAtomic(bookingId: string): Promise<BookingWithEvent> {
    return prisma.$transaction(async (tx) => {
      const booking = await tx.booking.findUnique({ where: { id: bookingId } });
      if (!booking) {
        throw new NotFoundError('Booking not found');
      }
      if (booking.status === 'CANCELLED') {
        throw new AppError('Booking is already cancelled', 400);
      }

      await tx.event.update({
        where: { id: booking.eventId },
        data: { seatsAvailable: { increment: booking.tickets } },
      });

      return tx.booking.update({
        where: { id: bookingId },
        data: { status: 'CANCELLED' },
        include: { event: true },
      });
    });
  }
}