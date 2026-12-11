import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const userPassword = await bcrypt.hash('User@123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@eventbook.com' },
    update: {},
    create: {
      name: 'System Admin',
      email: 'admin@eventbook.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  await prisma.user.upsert({
    where: { email: 'user@eventbook.com' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'user@eventbook.com',
      password: userPassword,
      role: 'USER',
    },
  });

  const futureDate = (daysAhead: number) => {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    d.setHours(19, 0, 0, 0);
    return d;
  };

  const sampleEvents = [
    {
      code: 'CON-2026-01',
      name: 'Neon Horizons Live Tour',
      venue: 'Grand Arena, Mumbai',
      category: 'concert',
      dateTime: futureDate(14),
      price: 1499,
      seatsAvailable: 120,
    },
    {
      code: 'TECH-2026-02',
      name: 'Full-Stack & AI Summit',
      venue: 'Convention Center, Pune',
      category: 'conference',
      dateTime: futureDate(21),
      price: 2999,
      seatsAvailable: 80,
    },
    {
      code: 'SPT-2026-03',
      name: 'Premier League Derby Night',
      venue: 'National Stadium',
      category: 'sports',
      dateTime: futureDate(10),
      price: 850,
      seatsAvailable: 45,
    },
    {
      code: 'THR-2026-04',
      name: 'The Midnight Stage Play',
      venue: 'Royal Opera House',
      category: 'theatre',
      dateTime: futureDate(30),
      price: 650,
      seatsAvailable: 60,
    },
  ];

  for (const ev of sampleEvents) {
    await prisma.event.upsert({
      where: { code: ev.code },
      update: {},
      create: ev,
    });
  }

  console.log('Seed completed: admin@eventbook.com / Admin@123, user@eventbook.com / User@123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });