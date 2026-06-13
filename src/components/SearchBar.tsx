import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = "Search countries..." }: SearchBarProps) {
  return (
    <div
      id="search-container"
      className="relative flex items-center w-full max-w-md"
    >
      <div className="absolute left-4 text-gray-400 dark:text-slate-500 pointer-events-none">
        <Search size={18} />
      </div>
      <input
        id="search-input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-11 pr-11 py-3 text-sm rounded-xl border border-gray-200 bg-white shadow-xs focus:border-slate-400 focus:ring-1 focus:ring-slate-400 outline-hidden transition-all text-slate-900 placeholder-gray-400 dark:bg-slate-800 dark:border-slate-700/80 dark:text-slate-150 dark:placeholder-slate-500 dark:focus:border-slate-500 dark:focus:ring-slate-500"
      />
      {value && (
        <button
          id="clear-search-btn"
          type="button"
          onClick={() => onChange("")}
          className="absolute right-4 p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:text-slate-500 dark:hover:text-slate-300 dark:hover:bg-slate-700/50 transition-colors cursor-pointer"
          title="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
