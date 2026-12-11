// frontend/src/components/EventFormModal.tsx
import { useState } from 'react';
import { EventItem } from '../types';

export interface EventFormValues {
  code: string;
  name: string;
  venue: string;
  category: string;
  dateTime: string;
  price: number;
  seatsAvailable: number;
}

export const EventFormModal = ({
  initial,
  onClose,
  onSubmit,
}: {
  initial?: EventItem | null;
  onClose: () => void;
  onSubmit: (values: EventFormValues) => Promise<void>;
}) => {
  const toLocalInput = (iso?: string) => {
    if (!iso) return '';
    const d = new Date(iso);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  };

  const [form, setForm] = useState<EventFormValues>({
    code: initial?.code || '',
    name: initial?.name || '',
    venue: initial?.venue || '',
    category: initial?.category || 'concert',
    dateTime: toLocalInput(initial?.dateTime),
    price: initial?.price ?? 0,
    seatsAvailable: initial?.seatsAvailable ?? 50,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit({
        ...form,
        dateTime: new Date(form.dateTime).toISOString(),
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-xl font-bold">{initial ? 'Update Event' : 'Create New Event'}</h2>
        {error && <div className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}

        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-slate-600">Event Code</label>
            <input
              required
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className={inputCls}
            >
              <option value="concert">Concert</option>
              <option value="conference">Conference</option>
              <option value="sports">Sports</option>
              <option value="theatre">Theatre</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-slate-600">Event Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-slate-600">Venue</label>
            <input
              required
              value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Date & Time</label>
            <input
              type="datetime-local"
              required
              value={form.dateTime}
              onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Ticket Price (₹)</label>
            <input
              type="number"
              min={0}
              step="0.01"
              required
              value={form.price}
              onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-medium text-slate-600">Seats Available</label>
            <input
              type="number"
              min={0}
              required
              value={form.seatsAvailable}
              onChange={(e) => setForm({ ...form, seatsAvailable: Number(e.target.value) })}
              className={inputCls}
            />
          </div>
          <div className="mt-3 flex justify-end gap-2 sm:col-span-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              {loading ? 'Saving...' : 'Save Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};