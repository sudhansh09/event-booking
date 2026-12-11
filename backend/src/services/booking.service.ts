import { AppError, ForbiddenError, NotFoundError } from '../utils/errors';
import { IBookingRepository, IEventRepository } from '../repositories/interfaces';

export class BookingService {
  constructor(
    private readonly bookingRepo: IBookingRepository,
    private readonly eventRepo: IEventRepository
  ) {}

  async bookTickets(userId: string, eventId: string, tickets: number, now = new Date()) {
    if (!Number.isInteger(tickets) || tickets < 1) {
      throw new AppError('Ticket count must be a whole number of at least 1', 400);
    }

    const event = await this.eventRepo.findById(eventId);
    if (!event) {
      throw new NotFoundError('Event not found');
    }

    if (event.dateTime <= now) {
      throw new AppError('Cannot book tickets for an event that has already started or passed', 400);
    }

    if (tickets > event.seatsAvailable) {
      throw new AppError(
        `Only ${event.seatsAvailable} seat(s) available for this event`,
        400
      );
    }

    const totalPrice = Number((event.price * tickets).toFixed(2));
    return this.bookingRepo.createBookingAtomic({
      userId,
      eventId,
      tickets,
      totalPrice,
    });
  }

  getUserBookings(userId: string) {
    return this.bookingRepo.findByUserId(userId);
  }

  async cancelBooking(userId: string, bookingId: string, now = new Date()) {
    const booking = await this.bookingRepo.findByIdWithEvent(bookingId);
    if (!booking) {
      throw new NotFoundError('Booking not found');
    }

    if (booking.userId !== userId) {
      throw new ForbiddenError('You can only cancel your own bookings');
    }

    if (booking.status === 'CANCELLED') {
      throw new AppError('Booking has already been cancelled', 400);
    }

    if (booking.event.dateTime <= now) {
      throw new AppError('Cannot cancel a booking after the event has started', 400);
    }

    return this.bookingRepo.cancelBookingAtomic(bookingId);
  }
}