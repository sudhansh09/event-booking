import { execSync } from 'child_process';
import { afterAll, beforeAll, beforeEach } from 'vitest';
import { prisma } from '../src/repositories/prisma';

beforeAll(() => {
  execSync('npx prisma db push --force-reset --skip-generate', {
    stdio: 'ignore',
  });
});

beforeEach(async () => {
  await prisma.booking.deleteMany();
  await prisma.event.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});