import { Search } from "lucide-react";

interface NotFoundPageProps {
  onGoHome?: () => void;
}

export default function NotFoundPage({ onGoHome }: NotFoundPageProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[65vh] text-center px-4">
      <div className="p-4 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-full mb-6">
        <Search size={40} className="stroke-[2.5]" />
      </div>
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
        404
      </h1>
      <p className="mt-3 text-lg font-bold text-slate-800 dark:text-slate-200">
        Page Not Found
      </p>
      <p className="mt-2 text-sm text-gray-400 dark:text-slate-500 max-w-sm font-medium">
        Sorry, we couldn't find the country or dashboard page you were looking for. Feel free to return to the atlas.
      </p>
      {onGoHome && (
        <button
          onClick={onGoHome}
          className="mt-8 px-6 py-2.5 text-xs font-bold leading-none tracking-widest uppercase rounded-xl bg-slate-990 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-950 transition-all shadow-md active:scale-95 cursor-pointer"
        >
          Return to Atlas
        </button>
      )}
    </div>
  );
}
