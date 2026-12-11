// backend/src/middleware/role.middleware.ts
import { NextFunction, Response } from 'express';
import { ForbiddenError, UnauthorizedError } from '../utils/errors';
import { AuthenticatedRequest } from './auth.middleware';

export const requireRole = (...allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new UnauthorizedError());
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new ForbiddenError('Admin access required'));
    }
    next();
  };
};