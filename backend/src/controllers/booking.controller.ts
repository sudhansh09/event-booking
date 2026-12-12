// backend/src/controllers/booking.controller.ts
import { NextFunction, Response } from 'express';
import { z } from 'zod';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { BookingService } from '../services/booking.service';

export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  book = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { tickets } = z.object({ tickets: z.number() }).parse(req.body);
      const booking = await this.bookingService.bookTickets(
        req.user!.userId,
        String(req.params.id),
        tickets
      );
      res.status(201).json(booking);
    } catch (err) {
      next(err);
    }
  };

  myBookings = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const bookings = await this.bookingService.getUserBookings(req.user!.userId);
      res.status(200).json(bookings);
    } catch (err) {
      next(err);
    }
  };

  cancel = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const booking = await this.bookingService.cancelBooking(
        req.user!.userId,
        String(req.params.id)
      );
      res.status(200).json(booking);
    } catch (err) {
      next(err);
    }
  };
}