import React from "react";
import { motion } from "motion/react";

interface BorderCountryProps {
  key?: React.Key;
  code: string;
  name?: string;
  onNavigate: (cca3: string) => void;
}

export default function BorderCountry({ code, name, onNavigate }: BorderCountryProps): React.JSX.Element {
  const displayName = name || code;

  return (
    <motion.button
      id={`border-${code}`}
      onClick={() => onNavigate(code)}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-gray-200 shadow-xs hover:border-gray-300 text-slate-700 hover:text-slate-900 transition-colors cursor-pointer dark:bg-slate-800 dark:border-slate-700/80 dark:hover:border-slate-600 dark:text-slate-300 dark:hover:text-slate-100"
    >
      <span className="truncate max-w-[120px]">{displayName}</span>
    </motion.button>
  );
}
