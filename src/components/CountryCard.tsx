import { motion } from "motion/react";
import { Country } from "../types";
import { formatNumber } from "../utils/formatters";
import FavoriteButton from "./FavoriteButton";
import { MapPin, Users, Globe } from "lucide-react";

interface CountryCardProps {
  country: Country;
  onNavigate: (cca3: string) => void;
}

export default function CountryCard({ country, onNavigate }: CountryCardProps) {
  const { cca3, flags, name, capital, population, region } = country;

  return (
    <motion.div
      id={`country-card-${cca3.toLowerCase()}`}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      onClick={() => onNavigate(cca3)}
      className="group relative flex flex-col h-full rounded-2xl border border-gray-100 bg-white shadow-xs hover:shadow-md dark:border-slate-800/80 dark:bg-slate-900 overflow-hidden cursor-pointer transition-shadow"
    >
      {/* Favorite Button Overlay */}
      <div className="absolute top-4 right-4 z-10">
        <FavoriteButton cca3={cca3} size={16} />
      </div>

      {/* Flag Image container */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-50 dark:bg-slate-800">
        <img
          src={flags.svg || flags.png}
          alt={flags.alt || `Flag of ${name.common}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
      </div>

      {/* Info Content */}
      <div className="flex flex-col flex-grow p-5">
        <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-600 dark:text-slate-100 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
          {name.common}
        </h3>

        {/* Specs list */}
        <div className="mt-4 space-y-2.5 flex-grow text-xs text-slate-500 dark:text-slate-400 font-medium">
          <div className="flex items-center gap-2">
            <Globe size={14} className="text-gray-400 dark:text-slate-505" />
            <span>
              Region: <strong className="text-slate-700 dark:text-slate-300 font-semibold">{region}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-gray-400 dark:text-slate-505" />
            <span className="truncate">
              Capital: <strong className="text-slate-700 dark:text-slate-300 font-semibold">{capital ? capital.join(", ") : "N/A"}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Users size={14} className="text-gray-400 dark:text-slate-505" />
            <span>
              Population: <strong className="text-slate-700 dark:text-slate-300 font-semibold">{formatNumber(population)}</strong>
            </span>
          </div>
        </div>

        {/* View Details prompt in footer */}
        <div className="mt-5 pt-3 border-t border-gray-50 dark:border-slate-800/60 flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors">
          <span>View Details</span>
          <span>→</span>
        </div>
      </div>
    </motion.div>
  );
}
