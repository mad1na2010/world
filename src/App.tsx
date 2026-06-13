import { useState, useEffect } from "react";
import { Sun, Moon, Globe, Heart, Home } from "lucide-react";
import HomePage from "./app/page";
import CountryDetailPage from "./app/country/[cca3]/page";
import FavoritesPage from "./app/favorites/page";
import NotFoundPage from "./app/not-found";
import { useFavorites } from "./hooks/useFavorites";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const { favorites } = useFavorites();
  const [path, setPath] = useState<string>(() => window.location.pathname);
  
  // Theme state manager
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("worldexplorer_theme");
      if (stored) return stored === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  // Sync state transitions & handle back/forward browser actions
  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Update theme classes on change
  useEffect(() => {
    const rootClass = document.body.classList;
    const documentClass = document.documentElement.classList;
    if (isDark) {
      rootClass.add("dark");
      documentClass.add("dark");
      localStorage.setItem("worldexplorer_theme", "dark");
    } else {
      rootClass.remove("dark");
      documentClass.remove("dark");
      localStorage.setItem("worldexplorer_theme", "light");
    }
  }, [isDark]);

  const navigate = (newPath: string) => {
    window.history.pushState({}, "", newPath);
    setPath(newPath);
    // Smooth scroll to top on route change
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Route matching processor
  const renderRoute = () => {
    // Normalizing paths (ignoring trailing slash)
    const normalizedPath = path.endsWith("/") && path.length > 1 ? path.slice(0, -1) : path;

    if (normalizedPath === "/" || normalizedPath === "" || normalizedPath.startsWith("/index.html")) {
      return (
        <HomePage
          onNavigate={(cca3) => navigate(`/country/${cca3.toLowerCase()}`)}
        />
      );
    }

    if (normalizedPath === "/favorites") {
      return (
        <FavoritesPage
          onNavigate={(cca3) => navigate(`/country/${cca3.toLowerCase()}`)}
          onGoHome={() => navigate("/")}
        />
      );
    }

    // Match country detail /country/[cca3]
    const countryMatch = normalizedPath.match(/^\/country\/([a-zA-Z0-9]+)$/);
    if (countryMatch) {
      const cca3 = countryMatch[1].toUpperCase();
      return (
        <CountryDetailPage
          cca3={cca3}
          onNavigate={(code) => navigate(`/country/${code.toLowerCase()}`)}
          onBack={() => navigate("/")}
        />
      );
    }

    return (
      <NotFoundPage
        onGoHome={() => navigate("/")}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 font-sans">
      {/* Global Brand Header Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-100/80 dark:bg-slate-900/80 dark:border-slate-800/60 p-4 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 text-slate-900 dark:text-white hover:opacity-90 select-none cursor-pointer"
          >
            <div className="p-2 bg-slate-900 text-white rounded-xl dark:bg-white dark:text-slate-950 transition-colors">
              <Globe size={18} className="animate-spin-slow" />
            </div>
            <span className="font-extrabold text-base lg:text-lg tracking-tight">
              WorldExplorer
            </span>
          </button>

          {/* Navigation Controls */}
          <div className="flex items-center gap-1.5 sm:gap-4 font-semibold text-xs sm:text-sm">
            <button
              id="nav-home"
              onClick={() => navigate("/")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                path === "/" || path.startsWith("/country")
                  ? "bg-slate-100/80 border-slate-200 dark:bg-slate-800 dark:border-slate-700/60 text-slate-900 dark:text-white font-bold"
                  : "bg-transparent border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <Home size={15} />
              <span className="hidden sm:inline">Home</span>
            </button>

            <button
              id="nav-favorites"
              onClick={() => navigate("/favorites")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all cursor-pointer relative ${
                path === "/favorites"
                  ? "bg-slate-100/80 border-slate-200 dark:bg-slate-800 dark:border-slate-700/60 text-slate-900 dark:text-white font-bold"
                  : "bg-transparent border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <Heart size={15} className={favorites.length > 0 ? "fill-red-500 text-red-500" : ""} />
              <span className="hidden sm:inline">Favorites</span>
              {favorites.length > 0 && (
                <span className="flex h-4 min-w-4 px-1 items-center justify-center text-[9px] font-black text-white bg-red-600 rounded-full">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Dark Mode toggle */}
            <button
              id="dark-mode-toggle"
              onClick={() => setIsDark(!isDark)}
              className="p-2.5 rounded-xl bg-gray-50 border border-gray-200 dark:bg-slate-800 dark:border-slate-700/60 text-slate-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700/80 transition-all cursor-pointer select-none"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main App Content View Frame */}
      <main className="flex-grow py-8 bg-slate-50 dark:bg-slate-950 transition-colors">
        <AnimatePresence mode="wait">
          <motion.div
            key={path}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {renderRoute()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global App Footer */}
      <footer id="app-footer" className="bg-white border-t border-gray-150/50 py-6 px-4 text-center text-[11px] font-semibold text-gray-400 dark:bg-slate-900 dark:border-slate-800/40 dark:text-slate-500 tracking-wider">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>REST Countries API • Built with Next.js</span>
          <span>© {new Date().getFullYear()} WorldExplorer Atlas. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
