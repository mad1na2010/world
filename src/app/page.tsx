import { useEffect, useState } from "react";
import { Country } from "../types";
import { getAllCountries } from "../lib/api";
import CountriesClient from "../components/CountriesClient";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

interface HomePageProps {
  onNavigate: (cca3: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Sync browser page title
    document.title = "WorldExplorer | Explore World Countries";
  }, []);

  async function fetchCountries() {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllCountries();
      setCountries(data);
      setLoading(false);
    } catch (err: any) {
      setError(
        err.message || "Failed to load country list from REST Countries API."
      );
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCountries();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 max-w-7xl mx-auto py-6 px-4">
        {/* Skeleton for Filters Header */}
        <div className="h-20 bg-gray-150/40 dark:bg-slate-800/20 rounded-2xl animate-pulse" />
        <Loading type="list" count={8} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20">
        <ErrorMessage message={error} onRetry={fetchCountries} />
      </div>
    );
  }

  return (
    <div id="home-view-container" className="max-w-7xl mx-auto py-6 px-4">
      <CountriesClient countries={countries} onNavigate={onNavigate} />
    </div>
  );
}
