// backend/src/controllers/event.controller.ts
import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { EventService } from '../services/event.service';

const createEventSchema = z.object({
  code: z.string().min(1, 'Event code is required'),
  name: z.string().min(1, 'Event name is required'),
  venue: z.string().min(1, 'Venue is required'),
  category: z.string().min(1, 'Category is required'),
  dateTime: z.coerce.date(),
  price: z.coerce.number().min(0, 'Price must be 0 or greater'),
  seatsAvailable: z.coerce.number().int().min(0, 'Seats must be a non-negative integer'),
});

const updateEventSchema = createEventSchema.partial();

export class EventController {
  constructor(private readonly eventService: EventService) {}

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const payload = createEventSchema.parse(req.body);
      const event = await this.eventService.createEvent(payload);
      res.status(201).json(event);
    } catch (err) {
      next(err);
    }
  };

  listUpcoming = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const events = await this.eventService.getUpcomingEvents();
      res.status(200).json(events);
    } catch (err) {
      next(err);
    }
  };

  search = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { name, venue, category, startDate, endDate, minPrice, maxPrice } = req.query;
      const events = await this.eventService.searchEvents({
        name: typeof name === 'string' && name.trim() ? name.trim() : undefined,
        venue: typeof venue === 'string' && venue.trim() ? venue.trim() : undefined,
        category: typeof category === 'string' && category.trim() ? category.trim().toLowerCase() : undefined,
        startDate: typeof startDate === 'string' && startDate ? new Date(startDate) : undefined,
        endDate: typeof endDate === 'string' && endDate ? new Date(endDate) : undefined,
        minPrice: typeof minPrice === 'string' && minPrice !== '' ? Number(minPrice) : undefined,
        maxPrice: typeof maxPrice === 'string' && maxPrice !== '' ? Number(maxPrice) : undefined,
      });
      res.status(200).json(events);
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const payload = updateEventSchema.parse(req.body);
      const event = await this.eventService.updateEvent(String(req.params.id), payload);
      res.status(200).json(event);
    } catch (err) {
      next(err);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.eventService.deleteEvent(String(req.params.id));
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };

  addSeats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { seats } = z.object({ seats: z.number().int().min(1) }).parse(req.body);
      const event = await this.eventService.addSeats(String(req.params.id), seats);
      res.status(200).json(event);
    } catch (err) {
      next(err);
    }
  };
}