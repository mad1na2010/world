import { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
}

export default function StatCard({ icon, label, value }: StatCardProps) {
  return (
    <div
      id={`stat-card-${label.toLowerCase().replace(/\s+/g, "-")}`}
      className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 bg-white/70 backdrop-blur-md shadow-xs dark:bg-slate-800/60 dark:border-slate-700/50 transition-all duration-300"
    >
      <div className="flex-shrink-0 p-2.5 rounded-lg bg-gray-50 text-slate-700 dark:bg-slate-700/60 dark:text-slate-300">
        {icon}
      </div>
      <div className="flex-grow min-w-0">
        <p className="text-xs font-semibold tracking-wider text-gray-400 dark:text-slate-500 uppercase">
          {label}
        </p>
        <p className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100 truncate">
          {value}
        </p>
      </div>
    </div>
  );
}
