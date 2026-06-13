import { useState, useMemo, useEffect } from "react";
import { Country } from "../types";
import { useDebounce } from "../hooks/useDebounce";
import SearchBar from "./SearchBar";
import RegionFilter from "./RegionFilter";
import SortDropdown, { SortOption } from "./SortDropdown";
import CountryCard from "./CountryCard";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Trophy, RefreshCw } from "lucide-react";

interface CountriesClientProps {
  countries: Country[];
  onNavigate: (cca3: string) => void;
}

export default function CountriesClient({ countries, onNavigate }: CountriesClientProps) {
  // Read initial values from URL search params
  const { initialSearch, initialRegion, initialSort } = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      initialSearch: params.get("search") || "",
      initialRegion: params.get("region") || "All",
      initialSort: (params.get("sort") as SortOption) || "name_asc",
    };
  }, []);

  const [search, setSearch] = useState<string>(initialSearch);
  const [selectedRegion, setSelectedRegion] = useState<string>(initialRegion);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);

  const debouncedSearch = useDebounce(search, 300);

  // Dynamic statistics calculated dynamically from countries array
  const stats = useMemo(() => {
    if (!countries || countries.length === 0) return null;
    
    // Total Population
    const totalPopulation = countries.reduce((sum, c) => sum + (c.population || 0), 0);
    
    // Largest by Area
    const largestByArea = [...countries].sort((a, b) => (b.area || 0) - (a.area || 0))[0];
    
    // Most Populated Country
    const mostPopulous = [...countries].sort((a, b) => (b.population || 0) - (a.population || 0))[0];

    // Pick Country of the Day (deterministic based on current date)
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const dailyIndex = dayOfYear % countries.length;
    const countryOfTheDay = countries[dailyIndex] || countries[0];

    return {
      totalPopulation,
      largestByArea,
      mostPopulous,
      countryOfTheDay
    };
  }, [countries]);

  // Sync state changes with URL Search Params
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (selectedRegion && selectedRegion !== "All") params.set("region", selectedRegion);
    if (sortBy && sortBy !== "name_asc") params.set("sort", sortBy);

    const newQuery = params.toString() ? `?${params.toString()}` : "";
    const newUrl = `${window.location.pathname}${newQuery}`;
    
    // Replace state quietly without triggering system full-page reloads
    window.history.replaceState({ ...window.history.state }, "", newUrl);
  }, [search, selectedRegion, sortBy]);

  // Client-side filtering and sorting engine
  const filteredAndSortedCountries = useMemo(() => {
    let result = [...countries];

    // Filter by Region
    if (selectedRegion !== "All") {
      result = result.filter(
        (country) =>
          country.region.toLowerCase() === selectedRegion.toLowerCase()
      );
    }

    // Filter by debounced search keyword
    if (debouncedSearch.trim()) {
      const keyword = debouncedSearch.toLowerCase().trim();
      result = result.filter(
        (country) =>
          country.name.common.toLowerCase().includes(keyword) ||
          (country.name.official &&
            country.name.official.toLowerCase().includes(keyword)) ||
          (country.capital &&
            country.capital.some((cap) =>
              cap.toLowerCase().includes(keyword)
            ))
      );
    }

    // Apply Sorting Options
    result.sort((a, b) => {
      switch (sortBy) {
        case "name_asc":
          return a.name.common.localeCompare(b.name.common);
        case "pop_desc":
          return b.population - a.population;
        case "pop_asc":
          return a.population - b.population;
        case "area_desc":
          return (b.area || 0) - (a.area || 0);
        case "area_asc":
          return (a.area || 0) - (b.area || 0);
        default:
          return 0;
      }
    });

    return result;
  }, [countries, selectedRegion, debouncedSearch, sortBy]);

  return (
    <div id="countries-explorer-client" className="space-y-8">
      {/* Dynamic Statistics and Quick Discover Section */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Quick Stats Summary Card */}
          <div className="md:col-span-2 bg-gradient-to-br from-indigo-50/50 to-white dark:from-slate-900/30 dark:to-slate-900/10 border border-gray-150/40 dark:border-slate-800/60 rounded-3xl p-5 flex flex-col justify-between shadow-xs">
            <div className="flex items-center justify-between gap-2 border-b border-gray-100 dark:border-slate-800/40 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Trophy size={16} className="text-indigo-500 dark:text-indigo-400" />
                <span className="text-xs font-black tracking-wider uppercase text-slate-500 dark:text-slate-400">
                  Global Insights & Records
                </span>
              </div>
              <span className="text-[10px] bg-indigo-100/50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 px-2 py-0.5 rounded-full font-bold">
                Live Data
              </span>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <h5 className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                  Total World Population
                </h5>
                <p className="text-lg font-black text-slate-800 dark:text-slate-100 tracking-tight mt-1">
                  {(stats.totalPopulation / 1e9).toFixed(2)} Billion
                </p>
                <span className="text-[10px] text-gray-450 dark:text-slate-500">Dynamic Summation</span>
              </div>

              <div>
                <h5 className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                  Largest by Area
                </h5>
                <button
                  onClick={() => onNavigate(stats.largestByArea.cca3)}
                  className="text-left group cursor-pointer"
                >
                  <p className="text-sm font-black text-slate-700 dark:text-slate-305 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:underline transition-colors mt-1 line-clamp-1">
                    {stats.largestByArea.name.common}
                  </p>
                  <span className="text-[10px] text-gray-400 dark:text-slate-500">
                    {(stats.largestByArea.area / 1e6).toFixed(1)}M km²
                  </span>
                </button>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h5 className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                  Highest Population
                </h5>
                <button
                  onClick={() => onNavigate(stats.mostPopulous.cca3)}
                  className="text-left group cursor-pointer"
                >
                  <p className="text-sm font-black text-slate-700 dark:text-slate-355 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:underline transition-colors mt-1 line-clamp-1">
                    {stats.mostPopulous.name.common}
                  </p>
                  <span className="text-[10px] text-gray-400 dark:text-slate-500">
                    {(stats.mostPopulous.population / 1e6).toFixed(1)}M People
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Special country recommendation / Surprise Me panel combo */}
          <div className="bg-white dark:bg-slate-800/40 border border-gray-150/40 dark:border-slate-800/80 rounded-3xl p-5 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between text-xs font-black uppercase text-gray-400 dark:text-slate-500 tracking-wider mb-3">
                <span>Discovery Zone</span>
                <span className="text-amber-500 dark:text-amber-400 flex items-center gap-1">
                  <Sparkles size={11} className="animate-pulse" /> RECOMMENDED
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-9 rounded-lg overflow-hidden flex-shrink-0 border border-gray-150 dark:border-slate-800 shadow-xs">
                  <img
                    src={stats.countryOfTheDay.flags.png}
                    alt={stats.countryOfTheDay.name.common}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Daily Spotlight</h4>
                  <button
                    onClick={() => onNavigate(stats.countryOfTheDay.cca3)}
                    className="text-sm font-extrabold text-slate-800 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline transition-colors cursor-pointer text-left truncate block w-full"
                  >
                    {stats.countryOfTheDay.name.common}
                  </button>
                </div>
              </div>
            </div>

            {/* Surprise Me Shuffle button */}
            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-700/60 flex items-center gap-2">
              <button
                onClick={() => {
                  if (countries.length > 0) {
                    const rnd = countries[Math.floor(Math.random() * countries.length)];
                    onNavigate(rnd.cca3);
                  }
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-black tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 text-center select-none"
              >
                <RefreshCw size={12} className="w-3.5 h-3.5" />
                SURPRISE ME! (SHUFFLE)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filters Shell */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-gray-50/50 border border-gray-150/40 dark:bg-slate-800/20 dark:border-slate-800/60 font-sans">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by common name, official name, capital..." />
        
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center flex-grow md:justify-end">
          <RegionFilter selectedRegion={selectedRegion} onSelectRegion={setSelectedRegion} />
          <div className="flex-shrink-0">
            <SortDropdown sortBy={sortBy} onSortChange={setSortBy} />
          </div>
        </div>
      </div>

      {/* Grid count stats line */}
      <div className="flex justify-between items-center text-xs font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-widest">
        <span>Showing {filteredAndSortedCountries.length} of {countries.length} Countries</span>
        {Object.values({ search, selectedRegion }).some(v => v && v !== "All") && (
          <button
            onClick={() => {
              setSearch("");
              setSelectedRegion("All");
              setSortBy("name_asc");
            }}
            className="text-amber-600 dark:text-amber-400 cursor-pointer hover:underline normal-case text-xs font-bold"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Countries Grid Area */}
      {filteredAndSortedCountries.length === 0 ? (
        <motion.div
          id="country-not-found-message"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center text-gray-500 dark:text-slate-400"
        >
          <span className="text-5xl mb-4" role="img" aria-label="Not Found">🔍</span>
          <h4 className="text-lg font-bold text-slate-700 dark:text-slate-300">Country not found</h4>
          <p className="text-sm mt-2 text-gray-400 dark:text-slate-500 max-w-sm">
            We couldn't matching any country with your parameters. Try typing something else or changing filters!
          </p>
        </motion.div>
      ) : (
        <motion.div
          layout
          id="countries-grid"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredAndSortedCountries.map((country) => (
              <motion.div
                key={country.cca3}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
              >
                <CountryCard country={country} onNavigate={onNavigate} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
