import { describe, expect, it, vi } from 'vitest';
import { IEventRepository } from '../../src/repositories/interfaces';
import { EventService } from '../../src/services/event.service';

describe('EventService (Unit)', () => {
  const futureDate = new Date(Date.now() + 86400000 * 5);

  const mockEvent = {
    id: 'evt-1',
    code: 'CON-01',
    name: 'Live Concert',
    venue: 'Main Arena',
    category: 'concert',
    dateTime: futureDate,
    price: 999,
    seatsAvailable: 100,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it('rejects creating an event with a duplicate event code', async () => {
    const eventRepo = {
      findByCode: vi.fn().mockResolvedValue(mockEvent),
    } as unknown as IEventRepository;
    const service = new EventService(eventRepo);

    await expect(
      service.createEvent({
        code: 'CON-01',
        name: 'Another Show',
        venue: 'Hall B',
        category: 'concert',
        dateTime: futureDate,
        price: 500,
        seatsAvailable: 50,
      })
    ).rejects.toThrow(/already exists/);
  });

  it('rejects negative or non-integer seatsAvailable on create', async () => {
    const eventRepo = {
      findByCode: vi.fn().mockResolvedValue(null),
    } as unknown as IEventRepository;
    const service = new EventService(eventRepo);

    await expect(
      service.createEvent({
        code: 'CON-02',
        name: 'Show',
        venue: 'Hall B',
        category: 'concert',
        dateTime: futureDate,
        price: 500,
        seatsAvailable: -5,
      })
    ).rejects.toThrow(/whole number/);
  });

  it('normalizes fields and creates a new event', async () => {
    const create = vi.fn().mockResolvedValue(mockEvent);
    const eventRepo = {
      findByCode: vi.fn().mockResolvedValue(null),
      create,
    } as unknown as IEventRepository;
    const service = new EventService(eventRepo);

    await service.createEvent({
      code: ' CON-01 ',
      name: ' Live Concert ',
      venue: ' Main Arena ',
      category: 'CONCERT',
      dateTime: futureDate,
      price: 999,
      seatsAvailable: 100,
    });

    expect(create).toHaveBeenCalledWith({
      code: 'CON-01',
      name: 'Live Concert',
      venue: 'Main Arena',
      category: 'concert',
      dateTime: futureDate,
      price: 999,
      seatsAvailable: 100,
    });
  });

  it('rejects updating event code to one owned by another event', async () => {
    const eventRepo = {
      findById: vi.fn().mockResolvedValue(mockEvent),
      findByCode: vi.fn().mockResolvedValue({ ...mockEvent, id: 'evt-2', code: 'TAKEN' }),
    } as unknown as IEventRepository;
    const service = new EventService(eventRepo);

    await expect(service.updateEvent('evt-1', { code: 'TAKEN' })).rejects.toThrow(
      /already exists/
    );
  });

  it('throws NotFoundError when deleting a non-existent event', async () => {
    const eventRepo = {
      findById: vi.fn().mockResolvedValue(null),
    } as unknown as IEventRepository;
    const service = new EventService(eventRepo);

    await expect(service.deleteEvent('missing-id')).rejects.toThrow(/Event not found/);
  });

  it('validates seat count and delegates addSeats', async () => {
    const addSeats = vi.fn().mockResolvedValue({ ...mockEvent, seatsAvailable: 150 });
    const eventRepo = {
      findById: vi.fn().mockResolvedValue(mockEvent),
      addSeats,
    } as unknown as IEventRepository;
    const service = new EventService(eventRepo);

    await expect(service.addSeats('evt-1', 0)).rejects.toThrow(/at least 1/);
    await service.addSeats('evt-1', 50);
    expect(addSeats).toHaveBeenCalledWith('evt-1', 50);
  });
});