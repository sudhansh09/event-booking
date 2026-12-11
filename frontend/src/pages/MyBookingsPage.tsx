// frontend/src/pages/MyBookingsPage.tsx
import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { BookingItem } from '../types';

export const MyBookingsPage = () => {
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [error, setError] = useState('');

  const loadBookings = async () => {
    const data = await apiRequest<BookingItem[]>('/bookings/me');
    setBookings(data);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id: string) => {
    setError('');
    try {
      await apiRequest(`/bookings/${id}/cancel`, { method: 'POST' });
      await loadBookings();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cancellation failed');
    }
  };

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">My Bookings</h1>
      {error && <div className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}

      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
          You have not booked any tickets yet.
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => {
            const canCancel =
              b.status === 'CONFIRMED' && new Date(b.event.dateTime) > new Date();
            return (
              <div
                key={b.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        b.status === 'CONFIRMED'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {b.status}
                    </span>
                    <span className="text-xs text-slate-400">
                      Booked {new Date(b.bookedAt).toLocaleString()}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{b.event.name}</h3>
                  <p className="text-sm text-slate-600">
                    {b.event.venue} • {new Date(b.event.dateTime).toLocaleString()}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {b.tickets} ticket(s) — Total: ₹{b.totalPrice.toFixed(2)}
                  </p>
                </div>

                {canCancel && (
                  <button
                    onClick={() => handleCancel(b.id)}
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
};