// backend/src/routes/booking.routes.ts
import { Router } from 'express';
import { BookingController } from '../controllers/booking.controller';
import { authenticate } from '../middleware/auth.middleware';
import { PrismaBookingRepository } from '../repositories/booking.repository';
import { PrismaEventRepository } from '../repositories/event.repository';
import { BookingService } from '../services/booking.service';

const router = Router();
const controller = new BookingController(
  new BookingService(new PrismaBookingRepository(), new PrismaEventRepository())
);

router.use(authenticate);

router.get('/me', controller.myBookings);
router.post('/:id/cancel', controller.cancel);

export default router;