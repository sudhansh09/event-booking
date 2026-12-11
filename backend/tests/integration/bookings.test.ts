import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app';
import { prisma } from '../../src/repositories/prisma';
import { signToken } from '../../src/utils/jwt';
import { hashPassword } from '../../src/utils/password';

const app = createApp();

async function seedAuth(role: 'USER' | 'ADMIN', suffix: string) {
  const user = await prisma.user.create({
    data: {
      name: suffix,
      email: `${suffix}@test.com`,
      password: await hashPassword('pass1234'),
      role,
    },
  });
  return {
    user,
    token: signToken({ userId: user.id, email: user.email, role: user.role }),
  };
}

describe('Bookings Endpoints (Integration)', () => {
  it('books tickets, deducts seats, prevents overbooking, and cancels cleanly', async () => {
    const admin = await seedAuth('ADMIN', 'admin1');
    const user = await seedAuth('USER', 'user1');
    const otherUser = await seedAuth('USER', 'user2');

    const eventRes = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${admin.token}`)
      .send({
        code: 'BK-1',
        name: 'Championship Final',
        venue: 'Main Stadium',
        category: 'sports',
        dateTime: new Date(Date.now() + 86400000 * 3).toISOString(),
        price: 250,
        seatsAvailable: 5,
      });
    const eventId = eventRes.body.id;

    // Exceeds available seats
    const overbook = await request(app)
      .post(`/api/events/${eventId}/book`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({ tickets: 6 });
    expect(overbook.status).toBe(400);

    // Valid booking
    const bookRes = await request(app)
      .post(`/api/events/${eventId}/book`)
      .set('Authorization', `Bearer ${user.token}`)
      .send({ tickets: 3 });
    expect(bookRes.status).toBe(201);
    expect(bookRes.body.totalPrice).toBe(750);
    expect(bookRes.body.status).toBe('CONFIRMED');

    // Verify seats reduced to 2
    const eventsAfterBook = await request(app)
      .get('/api/events')
      .set('Authorization', `Bearer ${user.token}`);
    expect(eventsAfterBook.body[0].seatsAvailable).toBe(2);

    // Other user cannot cancel
    const forbiddenCancel = await request(app)
      .post(`/api/bookings/${bookRes.body.id}/cancel`)
      .set('Authorization', `Bearer ${otherUser.token}`);
    expect(forbiddenCancel.status).toBe(403);

    // Owner cancels
    const cancelRes = await request(app)
      .post(`/api/bookings/${bookRes.body.id}/cancel`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(cancelRes.status).toBe(200);
    expect(cancelRes.body.status).toBe('CANCELLED');

    // Cannot cancel twice
    const doubleCancel = await request(app)
      .post(`/api/bookings/${bookRes.body.id}/cancel`)
      .set('Authorization', `Bearer ${user.token}`);
    expect(doubleCancel.status).toBe(400);

    // Seats restored to 5
    const eventsAfterCancel = await request(app)
      .get('/api/events')
      .set('Authorization', `Bearer ${user.token}`);
    expect(eventsAfterCancel.body[0].seatsAvailable).toBe(5);
  });
});