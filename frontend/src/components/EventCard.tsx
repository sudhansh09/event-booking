// // frontend/src/components/EventCard.tsx
// import { Calendar, MapPin, Tag, Users } from 'lucide-react';
// import { EventItem } from '../types';

// export const EventCard = ({
//   event,
//   onBook,
// }: {
//   event: EventItem;
//   onBook: (event: EventItem) => void;
// }) => {
//   const isPast = new Date(event.dateTime) <= new Date();
//   const isSoldOut = event.seatsAvailable <= 0;
//   const disabled = isPast || isSoldOut;

//   return (
//     <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
//       <div>
//         <div className="mb-3 flex items-center justify-between">
//           <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold capitalize text-indigo-700">
//             <Tag className="h-3 w-3" /> {event.category}
//           </span>
//           <span className="text-xs font-mono text-slate-400">{event.code}</span>
//         </div>

//         <h3 className="text-lg font-bold text-slate-900">{event.name}</h3>

//         <div className="mt-3 space-y-1.5 text-sm text-slate-600">
//           <p className="flex items-center gap-2">
//             <MapPin className="h-4 w-4 text-slate-400" /> {event.venue}
//           </p>
//           <p className="flex items-center gap-2">
//             <Calendar className="h-4 w-4 text-slate-400" />
//             {new Date(event.dateTime).toLocaleString()}
//           </p>
//           <p className="flex items-center gap-2">
//             <Users className="h-4 w-4 text-slate-400" />
//             {isSoldOut ? (
//               <span className="font-semibold text-rose-600">Sold Out</span>
//             ) : (
//               <span>{event.seatsAvailable} seats left</span>
//             )}
//           </p>
//         </div>
//       </div>

//       <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
//         <div>
//           <span className="text-xs text-slate-400">Price</span>
//           <p className="text-lg font-bold text-slate-900">₹{event.price.toFixed(2)}</p>
//         </div>

//         <button
//           disabled={disabled}
//           onClick={() => onBook(event)}
//           className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
//         >
//           {isPast ? 'Started' : isSoldOut ? 'Sold Out' : 'Book'}
//         </button>
//       </div>
//     </div>
//   );
// };

import { Calendar, MapPin, Ticket } from 'lucide-react';
import { EventItem } from '../types';

const categoryGradients: Record<string, string> = {
  concert: 'from-indigo-600 via-violet-600 to-fuchsia-500',
  conference: 'from-blue-600 via-indigo-600 to-cyan-500',
  sports: 'from-emerald-600 via-teal-600 to-cyan-500',
  theatre: 'from-rose-600 via-pink-600 to-amber-500',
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
  const gradient =
    categoryGradients[event.category.toLowerCase()] ||
    'from-indigo-600 via-purple-600 to-fuchsia-500';

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      {/* Gradient Banner */}
      <div className={`relative flex h-32 flex-col justify-between bg-gradient-to-br ${gradient} p-4 text-white`}>
        <div className="flex justify-end">
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-medium backdrop-blur-sm">
            {event.code}
          </span>
        </div>
        <div className="flex items-end justify-between">
          <span className="text-xs font-bold uppercase tracking-widest text-white/95">
            {event.category}
          </span>
          <Ticket className="h-6 w-6 text-white/80 transition-transform duration-200 group-hover:scale-110" />
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{event.name}</h3>

          <div className="mt-3 space-y-1.5 text-sm text-slate-500">
            <p className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
              {new Date(event.dateTime).toLocaleString()}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
              {event.venue}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xl font-extrabold text-slate-900">₹{event.price.toFixed(2)}</p>
            <p className="text-xs text-slate-400">
              {isSoldOut ? (
                <span className="font-semibold text-rose-600">Sold out</span>
              ) : (
                `${event.seatsAvailable} seats left`
              )}
            </p>
          </div>

          <button
            disabled={disabled}
            onClick={() => onBook(event)}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          >
            {isPast ? 'Started' : isSoldOut ? 'Sold Out' : 'Book tickets'}
          </button>
        </div>
      </div>
    </div>
  );
};