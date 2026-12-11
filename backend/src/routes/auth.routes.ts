// backend/src/routes/auth.routes.ts
import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { PrismaUserRepository } from '../repositories/user.repository';
import { AuthService } from '../services/auth.service';

const router = Router();
const controller = new AuthController(new AuthService(new PrismaUserRepository()));

router.post('/register', controller.register);
router.post('/login', controller.login);

export default router;