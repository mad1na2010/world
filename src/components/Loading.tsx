interface LoadingProps {
  type?: "list" | "detail" | "simple";
  count?: number;
}

export default function Loading({ type = "list", count = 8 }: LoadingProps) {
  if (type === "simple") {
    return (
      <div id="loading-spinner" className="flex justify-center items-center py-10">
        <div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-slate-800 animate-spin dark:border-slate-800 dark:border-t-slate-200" />
      </div>
    );
  }

  if (type === "detail") {
    return (
      <div id="loading-detail-view" className="max-w-4xl mx-auto py-6 px-4 animate-pulse">
        {/* Back Button Skeleton */}
        <div className="w-24 h-9 bg-gray-200 dark:bg-slate-800 rounded-lg mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Flag Skeleton */}
          <div className="aspect-4/3 w-full bg-gray-200 dark:bg-slate-800 rounded-2xl" />

          {/* Details Column */}
          <div>
            <div className="h-8 bg-gray-200 dark:bg-slate-800 rounded-md w-3/4 mb-4" />
            <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded-md w-1/2 mb-8" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-20 bg-gray-100 dark:bg-slate-800/60 rounded-xl" />
              ))}
            </div>

            <div className="space-y-4">
              <div className="h-5 bg-gray-200 dark:bg-slate-800 rounded-md w-full" />
              <div className="h-5 bg-gray-200 dark:bg-slate-800 rounded-md w-4/5" />
              <div className="h-5 bg-gray-200 dark:bg-slate-800 rounded-md w-2/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid list loading skeleton
  return (
    <div
      id="loading-grid-view"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-pulse"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-gray-100 dark:border-slate-800/80 bg-white dark:bg-slate-800/40 overflow-hidden"
        >
          {/* Flag skeleton */}
          <div className="aspect-video w-full bg-gray-200 dark:bg-slate-800" />
          {/* Content skeleton */}
          <div className="p-5 space-y-3">
            <div className="h-5 bg-gray-200 dark:bg-slate-800 rounded-md w-2/3" />
            <div className="space-y-2 pt-2">
              <div className="h-3 bg-gray-200 dark:bg-slate-800 rounded-md w-full" />
              <div className="h-3 bg-gray-200 dark:bg-slate-800 rounded-md w-4/5" />
              <div className="h-3 bg-gray-200 dark:bg-slate-800 rounded-md w-3/4" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
