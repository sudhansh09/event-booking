import { Armchair, Calendar, Edit2, Layers, Plus, Trash2, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { AddSeatsModal } from '../components/AddSeatsModal';
import { EventFormModal, EventFormValues } from '../components/EventFormModal';
import { EventItem } from '../types';

const categoryStyles: Record<string, string> = {
  concert: 'bg-purple-50 text-purple-700',
  conference: 'bg-blue-50 text-blue-700',
  sports: 'bg-emerald-50 text-emerald-700',
  theatre: 'bg-rose-50 text-rose-700',
};

export const AdminPage = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [editing, setEditing] = useState<EventItem | null | undefined>(undefined);
  const [addingSeatsTo, setAddingSeatsTo] = useState<EventItem | null>(null);

  const loadAll = async () => {
    const data = await apiRequest<EventItem[]>('/events/search');
    setEvents(data);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleSave = async (values: EventFormValues) => {
    if (editing) {
      await apiRequest(`/events/${editing.id}`, {
        method: 'PUT',
        body: JSON.stringify(values),
      });
    } else {
      await apiRequest('/events', {
        method: 'POST',
        body: JSON.stringify(values),
      });
    }
    loadAll();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this event?')) return;
    await apiRequest(`/events/${id}`, { method: 'DELETE' });
    loadAll();
  };

  const handleAddSeats = async (seats: number) => {
    if (!addingSeatsTo) return;
    await apiRequest(`/events/${addingSeatsTo.id}/add-seats`, {
      method: 'POST',
      body: JSON.stringify({ seats }),
    });
    loadAll();
  };

  const upcomingCount = events.filter((e) => new Date(e.dateTime) > new Date()).length;
  const totalSeats = events.reduce((sum, e) => sum + e.seatsAvailable, 0);

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      {/* Dark Control Header */}
      <section className="relative overflow-hidden rounded-3xl bg-[#070510] px-6 py-8 text-white shadow-lg sm:px-10">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-50 blur-3xl"
          style={{ background: 'radial-gradient(circle, #5b21b6 0%, transparent 70%)' }}
        />
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
              Control Center
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight">Manage Events</h1>
          </div>

          <button
            onClick={() => setEditing(null)}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-500 sm:self-auto"
          >
            <Plus className="h-4 w-4" /> Add Event
          </button>
        </div>
      </section>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Total Events</p>
            <p className="text-2xl font-extrabold text-slate-900">{events.length}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Upcoming Events</p>
            <p className="text-2xl font-extrabold text-slate-900">{upcomingCount}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Available Seats</p>
            <p className="text-2xl font-extrabold text-slate-900">{totalSeats}</p>
          </div>
        </div>
      </div>

      {/* Events Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3.5">Code</th>
              <th className="px-5 py-3.5">Event</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Date & Time</th>
              <th className="px-5 py-3.5">Price</th>
              <th className="px-5 py-3.5">Seats</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {events.map((ev) => (
              <tr key={ev.id} className="transition hover:bg-slate-50/80">
                <td className="px-5 py-4 font-mono text-xs text-slate-500">{ev.code}</td>
                <td className="px-5 py-4">
                  <div className="font-bold text-slate-900">{ev.name}</div>
                  <div className="text-xs text-slate-500">{ev.venue}</div>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                      categoryStyles[ev.category.toLowerCase()] || 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {ev.category}
                  </span>
                </td>
                <td className="px-5 py-4 text-slate-600">
                  {new Date(ev.dateTime).toLocaleString()}
                </td>
                <td className="px-5 py-4 font-semibold text-slate-900">
                  ₹{ev.price.toFixed(2)}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`font-bold ${
                      ev.seatsAvailable === 0 ? 'text-rose-600' : 'text-slate-900'
                    }`}
                  >
                    {ev.seatsAvailable}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex gap-2">
                    <button
                      onClick={() => setAddingSeatsTo(ev)}
                      title="Add Seats"
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                    >
                      <Armchair className="h-3.5 w-3.5" /> +Seats
                    </button>
                    <button
                      onClick={() => setEditing(ev)}
                      title="Edit"
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-slate-100"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(ev.id)}
                      title="Delete"
                      className="rounded-lg border border-rose-200 p-1.5 text-rose-600 transition hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing !== undefined && (
        <EventFormModal
          initial={editing}
          onClose={() => setEditing(undefined)}
          onSubmit={handleSave}
        />
      )}

      {addingSeatsTo && (
        <AddSeatsModal
          event={addingSeatsTo}
          onClose={() => setAddingSeatsTo(null)}
          onConfirm={handleAddSeats}
        />
      )}
    </main>
  );
};