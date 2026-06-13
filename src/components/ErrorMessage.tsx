import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      id="error-message-box"
      className="flex flex-col items-center justify-center text-center p-8 max-w-md mx-auto my-12 rounded-2xl border border-red-100 bg-red-50/50 dark:bg-red-950/10 dark:border-red-900/40"
    >
      <div className="p-3 bg-red-100 dark:bg-red-950/50 rounded-full text-red-600 dark:text-red-400 mb-4 animate-bounce">
        <AlertTriangle size={32} />
      </div>
      <h3 className="text-lg font-bold text-red-800 dark:text-red-400">
        Something went wrong
      </h3>
      <p className="mt-2 text-sm text-red-600/90 dark:text-red-500/95 leading-relaxed font-medium">
        {message}
      </p>
      {onRetry && (
        <button
          id="retry-fetch-btn"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-950 transition-all shadow-md active:scale-95 cursor-pointer"
        >
          <RefreshCw size={13} />
          Retry Request
        </button>
      )}
    </div>
  );
}
