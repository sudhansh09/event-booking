import { describe, expect, it, vi } from 'vitest';
import { IBookingRepository, IEventRepository } from '../../src/repositories/interfaces';
import { BookingService } from '../../src/services/booking.service';

describe('BookingService (Unit)', () => {
  const futureDate = new Date(Date.now() + 86400000);
  const pastDate = new Date(Date.now() - 86400000);

  const mockEvent = {
    id: 'evt-1',
    code: 'EVT-1',
    name: 'Test Concert',
    venue: 'Arena',
    category: 'concert',
    dateTime: futureDate,
    price: 500,
    seatsAvailable: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it('rejects non-integer or zero ticket counts', async () => {
    const eventRepo = { findById: vi.fn() } as unknown as IEventRepository;
    const bookingRepo = {} as IBookingRepository;
    const service = new BookingService(bookingRepo, eventRepo);

    await expect(service.bookTickets('u1', 'evt-1', 0)).rejects.toThrow(/whole number/);
    await expect(service.bookTickets('u1', 'evt-1', 1.5)).rejects.toThrow(/whole number/);
    await expect(service.bookTickets('u1', 'evt-1', -2)).rejects.toThrow(/whole number/);
  });

  it('rejects booking for past events', async () => {
    const eventRepo = {
      findById: vi.fn().mockResolvedValue({ ...mockEvent, dateTime: pastDate }),
    } as unknown as IEventRepository;
    const bookingRepo = {} as IBookingRepository;
    const service = new BookingService(bookingRepo, eventRepo);

    await expect(service.bookTickets('u1', 'evt-1', 2)).rejects.toThrow(/already started/);
  });

  it('calculates totalPrice accurately and delegates atomic booking', async () => {
    const eventRepo = {
      findById: vi.fn().mockResolvedValue(mockEvent),
    } as unknown as IEventRepository;
    const createBookingAtomic = vi.fn().mockResolvedValue({ id: 'b-1', totalPrice: 1500 });
    const bookingRepo = { createBookingAtomic } as unknown as IBookingRepository;
    const service = new BookingService(bookingRepo, eventRepo);

    await service.bookTickets('u1', 'evt-1', 3);
    expect(createBookingAtomic).toHaveBeenCalledWith({
      userId: 'u1',
      eventId: 'evt-1',
      tickets: 3,
      totalPrice: 1500,
    });
  });

  it('prevents cancelling another user booking', async () => {
    const bookingRepo = {
      findByIdWithEvent: vi.fn().mockResolvedValue({
        id: 'b-1',
        userId: 'owner-1',
        status: 'CONFIRMED',
        event: mockEvent,
      }),
    } as unknown as IBookingRepository;
    const service = new BookingService(bookingRepo, {} as IEventRepository);

    await expect(service.cancelBooking('other-user', 'b-1')).rejects.toThrow(/own bookings/);
  });
});