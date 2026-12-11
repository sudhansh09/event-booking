// backend/src/repositories/event.repository.ts
import { Event, Prisma } from '@prisma/client';
import { prisma } from './prisma';
import {
  CreateEventInput,
  EventSearchFilters,
  IEventRepository,
  UpdateEventInput,
} from './interfaces';

export class PrismaEventRepository implements IEventRepository {
  findById(id: string): Promise<Event | null> {
    return prisma.event.findUnique({ where: { id } });
  }

  findByCode(code: string): Promise<Event | null> {
    return prisma.event.findUnique({ where: { code } });
  }

  findUpcoming(now: Date): Promise<Event[]> {
    return prisma.event.findMany({
      where: { dateTime: { gt: now } },
      orderBy: { dateTime: 'asc' },
    });
  }

  search(filters: EventSearchFilters): Promise<Event[]> {
    const where: Prisma.EventWhereInput = {};

    if (filters.name) {
      where.name = { contains: filters.name, mode: 'insensitive' };
    }
    if (filters.venue) {
      where.venue = { contains: filters.venue, mode: 'insensitive' };
    }
    if (filters.category) {
      where.category = { equals: filters.category };
    }
    if (filters.startDate || filters.endDate) {
      where.dateTime = {};
      if (filters.startDate) where.dateTime.gte = filters.startDate;
      if (filters.endDate) where.dateTime.lte = filters.endDate;
    }
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      where.price = {};
      if (filters.minPrice !== undefined) where.price.gte = filters.minPrice;
      if (filters.maxPrice !== undefined) where.price.lte = filters.maxPrice;
    }

    return prisma.event.findMany({
      where,
      orderBy: { dateTime: 'asc' },
    });
  }

  create(data: CreateEventInput): Promise<Event> {
    return prisma.event.create({ data });
  }

  update(id: string, data: UpdateEventInput): Promise<Event> {
    return prisma.event.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await prisma.event.delete({ where: { id } });
  }

  addSeats(id: string, seats: number): Promise<Event> {
    return prisma.event.update({
      where: { id },
      data: { seatsAvailable: { increment: seats } },
    });
  }
}