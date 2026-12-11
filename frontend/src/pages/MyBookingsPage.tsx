import { Calendar, MapPin, Ticket, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { BookingItem } from '../types';

const categoryAccents: Record<string, string> = {
  concert: 'from-indigo-600 to-fuchsia-500',
  conference: 'from-blue-600 to-cyan-500',
  sports: 'from-emerald-600 to-teal-500',
  theatre: 'from-rose-600 to-amber-500',
};

export const MyBookingsPage = () => {
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const loadBookings = async () => {
    const data = await apiRequest<BookingItem[]>('/bookings/me');
    setBookings(data);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id: string) => {
    setError('');
    setCancellingId(id);
    try {
      await apiRequest(`/bookings/${id}/cancel`, { method: 'POST' });
      await loadBookings();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cancellation failed');
    } finally {
      setCancellingId(null);
    }
  };

  const confirmedCount = bookings.filter((b) => b.status === 'CONFIRMED').length;
  const totalTickets = bookings
    .filter((b) => b.status === 'CONFIRMED')
    .reduce((sum, b) => sum + b.tickets, 0);

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      {/* Compact Dark Header */}
      <section className="relative overflow-hidden rounded-3xl bg-[#070510] px-6 py-8 text-white shadow-lg sm:px-10">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-50 blur-3xl"
          style={{ background: 'radial-gradient(circle, #6d28d9 0%, transparent 70%)' }}
        />
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
              Your Passes
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight">My Bookings</h1>
          </div>

          <div className="flex gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur-sm">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Active</p>
              <p className="text-xl font-bold text-white">{confirmedCount}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur-sm">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Tickets</p>
              <p className="text-xl font-bold text-indigo-300">{totalTickets}</p>
            </div>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
          <Ticket className="mx-auto mb-3 h-8 w-8 text-slate-300" />
          You have not booked any tickets yet.
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => {
            const canCancel =
              b.status === 'CONFIRMED' && new Date(b.event.dateTime) > new Date();
            const accent =
              categoryAccents[b.event.category.toLowerCase()] || 'from-indigo-600 to-purple-500';

            return (
              <div
                key={b.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-md sm:flex-row"
              >
                {/* Left Gradient Accent Strip */}
                <div className={`h-2 w-full bg-gradient-to-b sm:h-auto sm:w-2.5 ${accent}`} />

                <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${
                          b.status === 'CONFIRMED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {b.status}
                      </span>
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold capitalize text-indigo-700">
                        {b.event.category}
                      </span>
                      <span className="text-xs text-slate-400">
                        Booked {new Date(b.bookedAt).toLocaleString()}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-slate-900">{b.event.name}</h3>

                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-slate-400" /> {b.event.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-slate-400" />
                        {new Date(b.event.dateTime).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Right Ticket Stub Section */}
                  <div className="flex items-center justify-between gap-5 border-t border-dashed border-slate-200 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        {b.tickets} {b.tickets === 1 ? 'ticket' : 'tickets'}
                      </p>
                      <p className="text-xl font-extrabold text-slate-900">
                        ₹{b.totalPrice.toFixed(2)}
                      </p>
                    </div>

                    {canCancel && (
                      <button
                        disabled={cancellingId === b.id}
                        onClick={() => handleCancel(b.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
                      >
                        <XCircle className="h-4 w-4" />
                        {cancellingId === b.id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
};