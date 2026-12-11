// backend/src/routes/event.routes.ts
import { Router } from 'express';
import { BookingController } from '../controllers/booking.controller';
import { EventController } from '../controllers/event.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';
import { PrismaBookingRepository } from '../repositories/booking.repository';
import { PrismaEventRepository } from '../repositories/event.repository';
import { BookingService } from '../services/booking.service';
import { EventService } from '../services/event.service';

const router = Router();
const eventRepo = new PrismaEventRepository();
const bookingRepo = new PrismaBookingRepository();

const eventController = new EventController(new EventService(eventRepo));
const bookingController = new BookingController(new BookingService(bookingRepo, eventRepo));

router.use(authenticate);

// Note: /search MUST come before /:id
router.get('/search', eventController.search);
router.get('/', eventController.listUpcoming);
router.post('/', requireRole('ADMIN'), eventController.create);
router.put('/:id', requireRole('ADMIN'), eventController.update);
router.delete('/:id', requireRole('ADMIN'), eventController.delete);

router.post('/:id/book', bookingController.book);
router.post('/:id/add-seats', requireRole('ADMIN'), eventController.addSeats);

export default router;