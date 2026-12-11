// // frontend/src/pages/DashboardPage.tsx
// import { useEffect, useState } from 'react';
// import { apiRequest } from '../api/client';
// import { BookModal } from '../components/BookModal';
// import { EventCard } from '../components/EventCard';
// import { emptyFilters, FilterState, SearchFilters } from '../components/SearchFilters';
// import { EventItem } from '../types';

// export const DashboardPage = () => {
//   const [events, setEvents] = useState<EventItem[]>([]);
//   const [filters, setFilters] = useState<FilterState>(emptyFilters);
//   const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
//   const [message, setMessage] = useState('');
//   const [loading, setLoading] = useState(true);

//   const fetchUpcoming = async () => {
//     setLoading(true);
//     try {
//       const data = await apiRequest<EventItem[]>('/events');
//       setEvents(data);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = async () => {
//     setLoading(true);
//     try {
//       const params = new URLSearchParams();
//       Object.entries(filters).forEach(([k, v]) => {
//         if (v) params.append(k, v);
//       });
//       const data = await apiRequest<EventItem[]>(`/events/search?${params.toString()}`);
//       setEvents(data);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUpcoming();
//   }, []);

//   const handleBook = async (tickets: number) => {
//     if (!selectedEvent) return;
//     await apiRequest(`/events/${selectedEvent.id}/book`, {
//       method: 'POST',
//       body: JSON.stringify({ tickets }),
//     });
//     setMessage(`Successfully booked ${tickets} ticket(s) for ${selectedEvent.name}!`);
//     fetchUpcoming();
//   };

//   return (
//     <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
//       <div>
//         <h1 className="text-2xl font-bold text-slate-900">Upcoming Events</h1>
//         <p className="text-sm text-slate-500">Discover and book seats for live experiences</p>
//       </div>

//       {message && (
//         <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
//           {message}
//         </div>
//       )}

//       <SearchFilters
//         filters={filters}
//         onChange={setFilters}
//         onSearch={handleSearch}
//         onReset={() => {
//           setFilters(emptyFilters);
//           fetchUpcoming();
//         }}
//       />

//       {loading ? (
//         <p className="text-sm text-slate-500">Loading events...</p>
//       ) : events.length === 0 ? (
//         <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
//           No events matched your criteria.
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
//           {events.map((ev) => (
//             <EventCard key={ev.id} event={ev} onBook={setSelectedEvent} />
//           ))}
//         </div>
//       )}

//       {selectedEvent && (
//         <BookModal
//           event={selectedEvent}
//           onClose={() => setSelectedEvent(null)}
//           onConfirm={handleBook}
//         />
//       )}
//     </main>
//   );
// };

import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { BookModal } from '../components/BookModal';
import { EventCard } from '../components/EventCard';
import { emptyFilters, FilterState, SearchFilters } from '../components/SearchFilters';
import { EventItem } from '../types';

export const DashboardPage = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchUpcoming = async () => {
    setLoading(true);
    try {
      const data = await apiRequest<EventItem[]>('/events');
      setEvents(data);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (customFilters = filters) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(customFilters).forEach(([k, v]) => {
        if (v) params.append(k, v);
      });
      const data = await apiRequest<EventItem[]>(`/events/search?${params.toString()}`);
      setEvents(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUpcoming();
  }, []);

  const handleBook = async (tickets: number) => {
    if (!selectedEvent) return;
    await apiRequest(`/events/${selectedEvent.id}/book`, {
      method: 'POST',
      body: JSON.stringify({ tickets }),
    });
    setMessage(`Successfully booked ${tickets} ticket(s) for ${selectedEvent.name}!`);
    fetchUpcoming();
  };

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      {/* Dark Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#070510] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-14">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-50 blur-3xl"
          style={{ background: 'radial-gradient(circle, #5b21b6 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
            Make Memories Happen
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Find your next{' '}
            <span className="bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">
              great experience.
            </span>
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Concerts, conferences, sports and more. Discover and book seats for live experiences.
          </p>

          {/* Hero Search Pill */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="mt-7 flex items-center rounded-2xl bg-white p-1.5 shadow-lg"
          >
            <Search className="ml-3 h-5 w-5 shrink-0 text-slate-400" />
            <input
              type="text"
              placeholder="Search events by name..."
              value={filters.name}
              onChange={(e) => setFilters({ ...filters, name: e.target.value })}
              className="w-full px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {message && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
          {message}
        </div>
      )}

      {/* Detailed Filters */}
      <SearchFilters
        filters={filters}
        onChange={setFilters}
        onSearch={() => handleSearch()}
        onReset={() => {
          setFilters(emptyFilters);
          fetchUpcoming();
        }}
      />

      {/* Section Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-indigo-600">Explore</p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900">Upcoming events</h2>
        </div>
        <span className="text-sm font-medium text-slate-500">
          {events.length} {events.length === 1 ? 'event' : 'events'}
        </span>
      </div>

      {/* Events Grid */}
      {loading ? (
        <p className="text-sm text-slate-500">Loading events...</p>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
          No events matched your criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => (
            <EventCard key={ev.id} event={ev} onBook={setSelectedEvent} />
          ))}
        </div>
      )}

      {selectedEvent && (
        <BookModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onConfirm={handleBook}
        />
      )}
    </main>
  );
};