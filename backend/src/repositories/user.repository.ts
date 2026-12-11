// backend/src/repositories/user.repository.ts
import { User } from '@prisma/client';
import { prisma } from './prisma';
import { IUserRepository } from './interfaces';

export class PrismaUserRepository implements IUserRepository {
  findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  }

  findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }

  create(data: { name: string; email: string; password: string; role: string }): Promise<User> {
    return prisma.user.create({ data });
  }
}