// // frontend/src/components/SearchFilters.tsx
// import { Search, X } from 'lucide-react';

// export interface FilterState {
//   name: string;
//   venue: string;
//   category: string;
//   startDate: string;
//   endDate: string;
//   minPrice: string;
//   maxPrice: string;
// }

// export const emptyFilters: FilterState = {
//   name: '',
//   venue: '',
//   category: '',
//   startDate: '',
//   endDate: '',
//   minPrice: '',
//   maxPrice: '',
// };

// export const SearchFilters = ({
//   filters,
//   onChange,
//   onSearch,
//   onReset,
// }: {
//   filters: FilterState;
//   onChange: (next: FilterState) => void;
//   onSearch: () => void;
//   onReset: () => void;
// }) => {
//   const inputCls =
//     'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none';

//   return (
//     <form
//       onSubmit={(e) => {
//         e.preventDefault();
//         onSearch();
//       }}
//       className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
//     >
//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
//         <input
//           placeholder="Search by event name..."
//           value={filters.name}
//           onChange={(e) => onChange({ ...filters, name: e.target.value })}
//           className={inputCls}
//         />
//         <input
//           placeholder="Venue..."
//           value={filters.venue}
//           onChange={(e) => onChange({ ...filters, venue: e.target.value })}
//           className={inputCls}
//         />
//         <select
//           value={filters.category}
//           onChange={(e) => onChange({ ...filters, category: e.target.value })}
//           className={inputCls}
//         >
//           <option value="">All Categories</option>
//           <option value="concert">Concert</option>
//           <option value="conference">Conference</option>
//           <option value="sports">Sports</option>
//           <option value="theatre">Theatre</option>
//         </select>
//         <div className="flex gap-2">
//           <input
//             type="number"
//             min="0"
//             placeholder="Min ₹"
//             value={filters.minPrice}
//             onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
//             className={inputCls}
//           />
//           <input
//             type="number"
//             min="0"
//             placeholder="Max ₹"
//             value={filters.maxPrice}
//             onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
//             className={inputCls}
//           />
//         </div>
//         {/* <input
//           type="date"
//           value={filters.startDate}
//           onChange={(e) => onChange({ ...filters, startDate: e.target.value })}
//           className={inputCls}
//         />
//         <input
//           type="date"
//           value={filters.endDate}
//           onChange={(e) => onChange({ ...filters, endDate: e.target.value })}
//           className={inputCls}
//         /> */}
//         <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5">
//           <label htmlFor="start-date" className="text-xs font-medium text-slate-500 whitespace-nowrap">
//             From
//           </label>
//           <input
//             id="start-date"
//             type="date"
//             value={filters.startDate}
//             onChange={(e) => onChange({ ...filters, startDate: e.target.value })}
//             className="w-full text-sm focus:outline-none"
//           />
//         </div>

//         <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5">
//           <label htmlFor="end-date" className="text-xs font-medium text-slate-500 whitespace-nowrap">
//             To
//           </label>
//           <input
//             id="end-date"
//             type="date"
//             min={filters.startDate || undefined}
//             value={filters.endDate}
//             onChange={(e) => onChange({ ...filters, endDate: e.target.value })}
//             className="w-full text-sm focus:outline-none"
//           />
//         </div>
//         <div className="flex gap-2 sm:col-span-2">
//           <button
//             type="submit"
//             className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
//           >
//             <Search className="h-4 w-4" /> Search
//           </button>
//           <button
//             type="button"
//             onClick={onReset}
//             className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
//           >
//             <X className="h-4 w-4" /> Reset
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// };

import { SlidersHorizontal, X } from 'lucide-react';

export interface FilterState {
  name: string;
  venue: string;
  category: string;
  startDate: string;
  endDate: string;
  minPrice: string;
  maxPrice: string;
}

export const emptyFilters: FilterState = {
  name: '',
  venue: '',
  category: '',
  startDate: '',
  endDate: '',
  minPrice: '',
  maxPrice: '',
};

export const SearchFilters = ({
  filters,
  onChange,
  onSearch,
  onReset,
}: {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onSearch: () => void;
  onReset: () => void;
}) => {
  const inputCls =
    'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
      className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <SlidersHorizontal className="h-3.5 w-3.5 text-indigo-600" /> Filter Events
        </span>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-indigo-600"
        >
          <X className="h-3.5 w-3.5" /> Reset all
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <input
          placeholder="Venue..."
          value={filters.venue}
          onChange={(e) => onChange({ ...filters, venue: e.target.value })}
          className={inputCls}
        />
        <select
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value })}
          className={inputCls}
        >
          <option value="">All Categories</option>
          <option value="concert">Concert</option>
          <option value="conference">Conference</option>
          <option value="sports">Sports</option>
          <option value="theatre">Theatre</option>
        </select>
        <input
          type="number"
          min="0"
          placeholder="Min ₹"
          value={filters.minPrice}
          onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
          className={inputCls}
        />
        <input
          type="number"
          min="0"
          placeholder="Max ₹"
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
          className={inputCls}
        />
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5">
          <label htmlFor="start-date" className="text-xs font-medium text-slate-400">
            From
          </label>
          <input
            id="start-date"
            type="date"
            value={filters.startDate}
            onChange={(e) => onChange({ ...filters, startDate: e.target.value })}
            className="w-full text-sm text-slate-700 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5">
          <label htmlFor="end-date" className="text-xs font-medium text-slate-400">
            To
          </label>
          <input
            id="end-date"
            type="date"
            min={filters.startDate || undefined}
            value={filters.endDate}
            onChange={(e) => onChange({ ...filters, endDate: e.target.value })}
            className="w-full text-sm text-slate-700 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-3 flex justify-end">
        <button
          type="submit"
          className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Apply Filters
        </button>
      </div>
    </form>
  );
};