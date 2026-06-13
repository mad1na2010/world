import { ArrowUpDown } from "lucide-react";

export type SortOption =
  | "name_asc"
  | "pop_desc"
  | "pop_asc"
  | "area_desc"
  | "area_asc";

interface SortDropdownProps {
  sortBy: SortOption;
  onSortChange: (option: SortOption) => void;
}

export default function SortDropdown({ sortBy, onSortChange }: SortDropdownProps) {
  return (
    <div
      id="sort-dropdown-container"
      className="relative flex items-center min-w-[200px]"
    >
      <div className="absolute left-3.5 text-gray-400 dark:text-slate-500 pointer-events-none">
        <ArrowUpDown size={15} />
      </div>
      <select
        id="sort-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        className="w-full pl-10 pr-9 py-2.5 text-xs font-semibold rounded-xl border border-gray-200 bg-white shadow-xs focus:border-slate-400 focus:ring-1 focus:ring-slate-400 outline-hidden transition-all appearance-none text-slate-700 dark:bg-slate-800 dark:border-slate-700/80 dark:text-slate-300 dark:focus:border-slate-500 dark:focus:ring-slate-500 cursor-pointer"
      >
        <option value="name_asc">Name: A-Z</option>
        <option value="pop_desc">Population: High to Low</option>
        <option value="pop_asc">Population: Low to High</option>
        <option value="area_desc">Area: High to Low</option>
        <option value="area_asc">Area: Low to High</option>
      </select>
      <div className="absolute right-3.5 pointer-events-none text-gray-400 dark:text-slate-500">
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  );
}
