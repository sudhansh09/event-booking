import { Calendar, MapPin, Ticket } from 'lucide-react';
import { EventItem } from '../types';

const categoryThemes: Record<string, { gradient: string; image: string }> = {
  concert: {
    gradient: 'from-indigo-900/85 via-violet-700/75 to-fuchsia-600/80',
    image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=800&q=80',
  },
  conference: {
    gradient: 'from-slate-900/85 via-indigo-800/75 to-cyan-600/80',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
  },
  sports: {
    gradient: 'from-emerald-950/85 via-teal-800/75 to-emerald-600/80',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80',
  },
  theatre: {
    gradient: 'from-rose-950/85 via-pink-800/75 to-amber-600/80',
    image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=80',
  },
};

export const EventCard = ({
  event,
  onBook,
}: {
  event: EventItem;
  onBook: (event: EventItem) => void;
}) => {
  const isPast = new Date(event.dateTime) <= new Date();
  const isSoldOut = event.seatsAvailable <= 0;
  const disabled = isPast || isSoldOut;

  const theme = categoryThemes[event.category.toLowerCase()] || categoryThemes.concert;

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      {/* Photo + Gradient Banner */}
      <div
        className="relative flex h-40 flex-col justify-between bg-slate-900 bg-cover bg-center p-4 text-white"
        style={{ backgroundImage: `url('${theme.image}')` }}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} transition-opacity duration-300 group-hover:opacity-90`}
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md">
            {event.category}
          </span>
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-medium backdrop-blur-md">
            {event.code}
          </span>
        </div>

        <div className="relative z-10 flex items-end justify-between">
          <span className="text-xs font-medium text-white/90">
            {isSoldOut ? 'Sold Out' : `${event.seatsAvailable} seats available`}
          </span>
          <Ticket className="h-5 w-5 text-white/80 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {event.name}
          </h3>

          <div className="mt-3 space-y-1.5 text-sm text-slate-500">
            <p className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-indigo-500" />
              {new Date(event.dateTime).toLocaleString()}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-indigo-500" />
              {event.venue}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Starting at
            </span>
            <p className="text-xl font-extrabold text-slate-900">₹{event.price.toFixed(2)}</p>
          </div>

          <button
            disabled={disabled}
            onClick={() => onBook(event)}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none"
          >
            {isPast ? 'Started' : isSoldOut ? 'Sold Out' : 'Book tickets'}
          </button>
        </div>
      </div>
    </div>
  );
};