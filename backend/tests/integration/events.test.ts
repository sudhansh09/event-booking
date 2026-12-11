import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app';
import { prisma } from '../../src/repositories/prisma';
import { signToken } from '../../src/utils/jwt';
import { hashPassword } from '../../src/utils/password';

const app = createApp();

async function createUserAndToken(role: 'USER' | 'ADMIN') {
  const user = await prisma.user.create({
    data: {
      name: role,
      email: `${role.toLowerCase()}-${Date.now()}@test.com`,
      password: await hashPassword('pass1234'),
      role,
    },
  });
  return {
    user,
    token: signToken({ userId: user.id, email: user.email, role: user.role }),
  };
}

describe('Events Endpoints (Integration)', () => {
  const futureDate = new Date(Date.now() + 86400000 * 5).toISOString();

  it('allows ADMIN to create event, forbids USER', async () => {
    const admin = await createUserAndToken('ADMIN');
    const user = await createUserAndToken('USER');

    const forbidden = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${user.token}`)
      .send({
        code: 'E-1',
        name: 'Rock Show',
        venue: 'Arena',
        category: 'concert',
        dateTime: futureDate,
        price: 100,
        seatsAvailable: 50,
      });
    expect(forbidden.status).toBe(403);

    const created = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${admin.token}`)
      .send({
        code: 'E-1',
        name: 'Rock Show',
        venue: 'Arena',
        category: 'concert',
        dateTime: futureDate,
        price: 100,
        seatsAvailable: 50,
      });
    expect(created.status).toBe(201);
    expect(created.body.code).toBe('E-1');
  });

  it('rejects duplicate event codes on create and update', async () => {
    const admin = await createUserAndToken('ADMIN');

    await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${admin.token}`)
      .send({
        code: 'DUP-1',
        name: 'Show 1',
        venue: 'Hall A',
        category: 'concert',
        dateTime: futureDate,
        price: 100,
        seatsAvailable: 20,
      });

    const dupCreate = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${admin.token}`)
      .send({
        code: 'DUP-1',
        name: 'Show 2',
        venue: 'Hall B',
        category: 'theatre',
        dateTime: futureDate,
        price: 200,
        seatsAvailable: 30,
      });
    expect(dupCreate.status).toBe(409);
  });

  it('searches events by category and price range', async () => {
    const admin = await createUserAndToken('ADMIN');

    await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${admin.token}`)
      .send({
        code: 'S-1',
        name: 'Jazz Night',
        venue: 'Blue Note',
        category: 'concert',
        dateTime: futureDate,
        price: 50,
        seatsAvailable: 30,
      });

    await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${admin.token}`)
      .send({
        code: 'S-2',
        name: 'Tech Conf',
        venue: 'Expo Center',
        category: 'conference',
        dateTime: futureDate,
        price: 500,
        seatsAvailable: 100,
      });

    const res = await request(app)
      .get('/api/events/search?category=concert&maxPrice=100')
      .set('Authorization', `Bearer ${admin.token}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].code).toBe('S-1');
  });
});