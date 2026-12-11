// frontend/src/components/AddSeatsModal.tsx
import { useState } from 'react';
import { EventItem } from '../types';

export const AddSeatsModal = ({
  event,
  onClose,
  onConfirm,
}: {
  event: EventItem;
  onClose: () => void;
  onConfirm: (seats: number) => Promise<void>;
}) => {
  const [seats, setSeats] = useState(25);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onConfirm(seats);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add seats');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-lg font-bold">Add Seats — {event.name}</h2>
        <p className="text-sm text-slate-500">Current seats: {event.seatsAvailable}</p>
        {error && <div className="mt-2 rounded bg-rose-50 p-2 text-sm text-rose-700">{error}</div>}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <input
            type="number"
            min={1}
            required
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2 text-sm">
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
            >
              {loading ? 'Adding...' : 'Add Seats'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};