import { useEffect, useState, useMemo } from "react";
import { Country } from "../../types";
import { getAllCountries } from "../../lib/api";
import { useFavorites } from "../../hooks/useFavorites";
import CountryCard from "../../components/CountryCard";
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import { Trash2, Heart, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FavoritesPageProps {
  onNavigate: (cca3: string) => void;
  onGoHome: () => void;
}

export default function FavoritesPage({ onNavigate, onGoHome }: FavoritesPageProps) {
  const { favorites, clearFavorites } = useFavorites();
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Dynamic page title sync
    document.title = "Favorites | WorldExplorer";
  }, []);

  useEffect(() => {
    let active = true;
    async function fetchCountries() {
      try {
        setLoading(true);
        const data = await getAllCountries();
        if (active) {
          setCountries(data);
          setLoading(false);
        }
      } catch (err: any) {
        if (active) {
          setError(err.message || "Failed to load countries list.");
          setLoading(false);
        }
      }
    }
    fetchCountries();
    return () => {
      active = false;
    };
  }, []);

  // Filter full countries list down to favorited codes only
  const favoriteCountries = useMemo(() => {
    const uppercaseFavorites = favorites.map((code) => code.toUpperCase());
    return countries.filter((country) =>
      uppercaseFavorites.includes(country.cca3.toUpperCase())
    );
  }, [countries, favorites]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-10 px-4 space-y-8">
        <div className="h-8 bg-gray-200 dark:bg-slate-800 rounded-md w-48 animate-pulse" />
        <Loading type="list" count={4} />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  }

  return (
    <motion.div
      id="favorites-page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto py-6 px-4"
    >
      {/* Head line controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-gray-100 dark:border-slate-800/80">
        <div>
          <h1 id="favorites-title" className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
            Saved countries
          </h1>
          <p id="favorites-subtitle" className="text-sm font-semibold text-gray-400 dark:text-slate-500 mt-1">
            Displaying your custom local bookmarked countries
          </p>
        </div>

        {favoriteCountries.length > 0 && (
          <button
            id="clear-all-favorites-btn"
            onClick={clearFavorites}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:text-white dark:text-red-400 dark:hover:text-white border border-red-200 hover:bg-red-600 hover:border-red-600 dark:border-red-900/60 dark:hover:bg-red-800 dark:hover:border-red-800 rounded-xl transition-all cursor-pointer select-none"
          >
            <Trash2 size={13} />
            CLEAR ALL FAVORITES
          </button>
        )}
      </div>

      {/* Empty visual status */}
      {favoriteCountries.length === 0 ? (
        <motion.div
          id="empty-favorites-box"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 px-4 text-center border-2 border-dashed border-gray-150 dark:border-slate-800 rounded-2xl max-w-lg mx-auto bg-gray-50/20 dark:bg-slate-900/10"
        >
          <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded-full text-gray-300 dark:text-slate-700 mb-6">
            <Heart size={36} className="stroke-2" />
          </div>
          <h3 id="empty-fav-message" className="text-lg font-black text-slate-800 dark:text-slate-200">
            No favorites bookmarked
          </h3>
          <p id="empty-fav-desc" className="text-sm mt-2 text-gray-400 dark:text-slate-500 leading-relaxed max-w-xs font-medium">
            Browse through the atlas, explore world cultures, and hit the heart icon to save countries here for quick reference!
          </p>

          <button
            id="explore-back-home-btn"
            onClick={onGoHome}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold leading-none uppercase tracking-wider rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-950 transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <ArrowLeft size={13} />
            Explore all countries
          </button>
        </motion.div>
      ) : (
        /* Favorited countries grid with animation entrance */
        <motion.div
          id="favorites-grid"
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {favoriteCountries.map((country) => (
              <motion.div
                key={country.cca3}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <CountryCard country={country} onNavigate={onNavigate} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </motion.div>
  );
}
