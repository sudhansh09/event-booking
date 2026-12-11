import { Search, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { BookModal } from '../components/BookModal';
import { EventCard } from '../components/EventCard';
import { emptyFilters, FilterState, SearchFilters } from '../components/SearchFilters';
import { EventItem } from '../types';

const CATEGORIES = [
  { label: 'All Events', value: '' },
  { label: 'Concerts', value: 'concert' },
  { label: 'Conferences', value: 'conference' },
  { label: 'Sports', value: 'sports' },
  { label: 'Theatre', value: 'theatre' },
];

export const DashboardPage = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [showAdvanced, setShowAdvanced] = useState(false);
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

  const handleCategoryClick = (category: string) => {
    const next = { ...filters, category };
    setFilters(next);
    if (!category && !next.name && !next.venue && !next.minPrice && !next.maxPrice && !next.startDate && !next.endDate) {
      fetchUpcoming();
    } else {
      handleSearch(next);
    }
  };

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
    <main className="mx-auto max-w-6xl space-y-7 px-4 py-8">
      {/* Dark Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#070510] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-14">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-55 blur-3xl"
          style={{ background: 'radial-gradient(circle, #6d28d9 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #4f46e5 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
            Make Memories Happen
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Find your next{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-fuchsia-300 bg-clip-text text-transparent">
              great experience.
            </span>
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Concerts, conferences, sports and more. Discover and book seats for live experiences.
          </p>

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

      {/* Category Pills + More Filters Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat.value;
            return (
              <button
                key={cat.label}
                onClick={() => handleCategoryClick(cat.value)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-600'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setShowAdvanced((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
            showAdvanced
              ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          {showAdvanced ? 'Hide Filters' : 'More Filters'}
        </button>
      </div>

      {/* Collapsible Advanced Filters */}
      {showAdvanced && (
        <SearchFilters
          filters={filters}
          onChange={setFilters}
          onSearch={() => handleSearch()}
          onReset={() => {
            setFilters(emptyFilters);
            fetchUpcoming();
          }}
        />
      )}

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