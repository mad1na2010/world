import React from "react";
import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useFavorites } from "../hooks/useFavorites";

interface FavoriteButtonProps {
  cca3: string;
  size?: number;
  showText?: boolean;
}

export default function FavoriteButton({ cca3, size = 20, showText = false }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(cca3);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    toggleFavorite(cca3);
  };

  return (
    <motion.button
      id={`fav-btn-${cca3}`}
      onClick={handleClick}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-colors cursor-pointer select-none ${
        favorited
          ? "bg-red-50 text-red-600 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900/60"
          : "bg-gray-50 hover:bg-gray-100 text-gray-500 border-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-400 dark:border-slate-700/60"
      }`}
    >
      <Heart
        size={size}
        className={`transition-all duration-300 ${
          favorited ? "fill-red-650 stroke-red-600 text-red-600 dark:fill-red-500 dark:stroke-red-400" : "fill-transparent"
        }`}
      />
      {showText && (
        <span className="text-xs font-semibold tracking-wide uppercase">
          {favorited ? "Favorited" : "Favorite"}
        </span>
      )}
    </motion.button>
  );
}
