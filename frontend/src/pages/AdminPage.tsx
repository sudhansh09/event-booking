// frontend/src/pages/AdminPage.tsx
import { Plus, Trash2, Edit2, Armchair } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { AddSeatsModal } from '../components/AddSeatsModal';
import { EventFormModal, EventFormValues } from '../components/EventFormModal';
import { EventItem } from '../types';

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

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Admin — Manage Events</h1>
        <button
          onClick={() => setEditing(null)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Add Event
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">Date & Time</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Seats</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {events.map((ev) => (
              <tr key={ev.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-xs">{ev.code}</td>
                <td className="px-4 py-3 font-medium text-slate-900">
                  {ev.name}
                  <div className="text-xs text-slate-500">{ev.venue}</div>
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {new Date(ev.dateTime).toLocaleString()}
                </td>
                <td className="px-4 py-3">₹{ev.price.toFixed(2)}</td>
                <td className="px-4 py-3 font-semibold">{ev.seatsAvailable}</td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex gap-2">
                    <button
                      onClick={() => setAddingSeatsTo(ev)}
                      title="Add Seats"
                      className="rounded-lg border border-emerald-200 p-1.5 text-emerald-700 hover:bg-emerald-50"
                    >
                      <Armchair className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setEditing(ev)}
                      title="Edit"
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(ev.id)}
                      title="Delete"
                      className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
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