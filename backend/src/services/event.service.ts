import { AppError, ConflictError, NotFoundError } from '../utils/errors';
import {
  CreateEventInput,
  EventSearchFilters,
  IEventRepository,
  UpdateEventInput,
} from '../repositories/interfaces';

export class EventService {
  constructor(private readonly eventRepo: IEventRepository) {}

  async createEvent(input: CreateEventInput) {
    const existingCode = await this.eventRepo.findByCode(input.code.trim());
    if (existingCode) {
      throw new ConflictError(`Event code "${input.code}" already exists`);
    }

    if (!Number.isInteger(input.seatsAvailable) || input.seatsAvailable < 0) {
      throw new AppError('Seats available must be a whole number of at least 0', 400);
    }

    return this.eventRepo.create({
      ...input,
      code: input.code.trim(),
      name: input.name.trim(),
      venue: input.venue.trim(),
      category: input.category.trim().toLowerCase(),
    });
  }

  getUpcomingEvents(now = new Date()) {
    return this.eventRepo.findUpcoming(now);
  }

  searchEvents(filters: EventSearchFilters) {
    return this.eventRepo.search(filters);
  }

  async updateEvent(id: string, input: UpdateEventInput) {
    const existing = await this.eventRepo.findById(id);
    if (!existing) {
      throw new NotFoundError('Event not found');
    }

    if (input.code && input.code.trim() !== existing.code) {
      const codeOwner = await this.eventRepo.findByCode(input.code.trim());
      if (codeOwner && codeOwner.id !== id) {
        throw new ConflictError(`Event code "${input.code}" already exists`);
      }
    }

    return this.eventRepo.update(id, {
      ...input,
      code: input.code?.trim(),
      name: input.name?.trim(),
      venue: input.venue?.trim(),
      category: input.category?.trim().toLowerCase(),
    });
  }

  async deleteEvent(id: string) {
    const existing = await this.eventRepo.findById(id);
    if (!existing) {
      throw new NotFoundError('Event not found');
    }
    await this.eventRepo.delete(id);
  }

  async addSeats(id: string, seats: number) {
    if (!Number.isInteger(seats) || seats < 1) {
      throw new AppError('Seats to add must be a whole number of at least 1', 400);
    }
    const existing = await this.eventRepo.findById(id);
    if (!existing) {
      throw new NotFoundError('Event not found');
    }
    return this.eventRepo.addSeats(id, seats);
  }
}