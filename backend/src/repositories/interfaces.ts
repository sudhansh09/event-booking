import { Booking, Event, User } from '@prisma/client';

export type BookingWithEvent = Booking & { event: Event };

export interface EventSearchFilters {
  name?: string;
  venue?: string;
  category?: string;
  startDate?: Date;
  endDate?: Date;
  minPrice?: number;
  maxPrice?: number;
}

export interface CreateEventInput {
  code: string;
  name: string;
  venue: string;
  category: string;
  dateTime: Date;
  price: number;
  seatsAvailable: number;
}

export type UpdateEventInput = Partial<CreateEventInput>;

export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  create(data: { name: string; email: string; password: string; role: string }): Promise<User>;
}

export interface IEventRepository {
  findById(id: string): Promise<Event | null>;
  findByCode(code: string): Promise<Event | null>;
  findUpcoming(now: Date): Promise<Event[]>;
  search(filters: EventSearchFilters): Promise<Event[]>;
  create(data: CreateEventInput): Promise<Event>;
  update(id: string, data: UpdateEventInput): Promise<Event>;
  delete(id: string): Promise<void>;
  addSeats(id: string, seats: number): Promise<Event>;
}

export interface IBookingRepository {
  findByIdWithEvent(id: string): Promise<BookingWithEvent | null>;
  findByUserId(userId: string): Promise<BookingWithEvent[]>;
  createBookingAtomic(params: {
    userId: string;
    eventId: string;
    tickets: number;
    totalPrice: number;
  }): Promise<BookingWithEvent>;
  cancelBookingAtomic(bookingId: string): Promise<BookingWithEvent>;
}