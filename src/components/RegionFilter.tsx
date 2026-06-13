interface RegionFilterProps {
  selectedRegion: string;
  onSelectRegion: (region: string) => void;
}

const REGIONS = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function RegionFilter({ selectedRegion, onSelectRegion }: RegionFilterProps) {
  return (
    <div
      id="region-filter-container"
      className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-slate-700 w-full max-w-full"
    >
      {REGIONS.map((region) => {
        const isActive = region.toLowerCase() === selectedRegion.toLowerCase();
        return (
          <button
            id={`region-btn-${region.toLowerCase()}`}
            key={region}
            onClick={() => onSelectRegion(region)}
            className={`cursor-pointer px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-200 whitespace-nowrap select-none ${
              isActive
                ? "bg-slate-900 border-slate-900 text-white shadow-sm dark:bg-slate-100 dark:border-slate-100 dark:text-slate-950"
                : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900 dark:bg-slate-800 dark:border-slate-700/80 dark:text-slate-450 dark:hover:text-slate-200"
            }`}
          >
            {region}
          </button>
        );
      })}
    </div>
  );
}
