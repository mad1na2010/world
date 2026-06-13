import React, { useEffect, useState } from "react";
import { Country } from "../../../types";
import { getCountryByCode, getAllCountries } from "../../../lib/api";
import { formatNumber, formatArea, formatLanguages, formatCurrencies } from "../../../utils/formatters";
import StatCard from "../../../components/StatCard";
import BorderCountry from "../../../components/BorderCountry";
import FavoriteButton from "../../../components/FavoriteButton";
import Loading from "../../../components/Loading";
import ErrorMessage from "../../../components/ErrorMessage";
import { ArrowLeft, Users, Landmark, Globe2, Compass, Watch, HelpCircle, ShieldAlert, MapPin, Layers, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

interface CountryPageProps {
  cca3: string;
  onNavigate: (cca3: string) => void;
  onBack: () => void;
}

export default function CountryDetailPage({ cca3, onNavigate, onBack }: CountryPageProps) {
  const [country, setCountry] = useState<Country | null>(null);
  const [borderNames, setBorderNames] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(5);
  const [mapType, setMapType] = useState<string>("m");

  useEffect(() => {
    let active = true;
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        
        let targetCountry: Country;
        try {
          targetCountry = await getCountryByCode(cca3);
        } catch (e) {
          throw new Error(`Country with code "${cca3}" could not be loaded.`);
        }

        // Fetch all countries to build a mapping dictionary for Border Country Names
        let borderLookup: Record<string, string> = {};
        if (targetCountry.borders && targetCountry.borders.length > 0) {
          try {
            const all = await getAllCountries();
            borderLookup = all.reduce((acc, curr) => {
              acc[curr.cca3.toUpperCase()] = curr.name.common;
              return acc;
            }, {} as Record<string, string>);
          } catch (borderErr) {
            console.warn("Failed to retrieve border names dictionary, showing ISO codes.", borderErr);
          }
        }

        if (active) {
          setCountry(targetCountry);
          setBorderNames(borderLookup);
          setLoading(false);
          
          // Dynamically adjust browser page title
          document.title = `${targetCountry.name.common} | WorldExplorer`;
        }
      } catch (err: any) {
        if (active) {
          setError(err.message || "Failed to fetch country detail information.");
          setLoading(false);
        }
      }
    }

    if (cca3) {
      fetchData();
    }
    
    return () => {
      active = false;
    };
  }, [cca3]);

  if (loading) {
    return <Loading type="detail" />;
  }

  if (error || !country) {
    return <ErrorMessage message={error || "Country metadata missing."} onRetry={onBack} />;
  }

  const {
    name,
    flags,
    population,
    area,
    region,
    subregion,
    capital,
    languages,
    currencies,
    borders,
    timezones,
    continents,
    tld,
    latlng,
  } = country;

  return (
    <motion.div
      id={`country-detail-container-${cca3.toLowerCase()}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-5xl mx-auto py-6 px-4"
    >
      {/* Navigation Top Action */}
      <div className="flex justify-between items-center mb-8">
        <button
          id="back-to-home-btn"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold leading-none tracking-wider text-slate-700 hover:text-slate-900 bg-white hover:bg-gray-50 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700 rounded-xl shadow-xs transition-colors cursor-pointer select-none"
        >
          <ArrowLeft size={14} />
          BACK TO COUNTRIES
        </button>

        <FavoriteButton cca3={cca3} showText size={18} />
      </div>

      {/* Primary Flag & Content Presentation Shell */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-start">
        {/* Left Aspect Flag Box */}
        <motion.div
          id="detail-flag-shadow-frame"
          whileHover={{ scale: 1.01 }}
          className="relative aspect-4/3 rounded-2xl overflow-hidden border border-gray-150/50 bg-white/40 shadow-md dark:border-slate-800/80 dark:bg-slate-950/20"
        >
          <img
            src={flags.svg || flags.png}
            alt={flags.alt || `Flag of ${name.common}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Right Details Copy Layout */}
        <div className="space-y-6">
          <div>
            <h1 id="country-common-title" className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              {name.common}
            </h1>
            <p id="country-official-label" className="mt-2 text-sm italic font-medium text-slate-500 dark:text-slate-400">
              Official: {name.official}
            </p>
          </div>

          {/* Quick Statistics Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <StatCard
              icon={<Users size={18} />}
              label="Population"
              value={formatNumber(population)}
            />
            <StatCard
              icon={<Compass size={18} />}
              label="Surface Area"
              value={formatArea(area)}
            />
            <StatCard
              icon={<Globe2 size={18} />}
              label="Region"
              value={`${region} (${subregion || "N/A"})`}
            />
            <StatCard
              icon={<Landmark size={18} />}
              label="Capital"
              value={capital ? capital.join(", ") : "N/A"}
            />
          </div>

          {/* Deep Metadata Lists */}
          <div className="pt-6 border-t border-gray-100 dark:border-slate-800/80 space-y-4 text-sm">
            <div className="grid grid-cols-3 py-1 border-b border-gray-50/50 dark:border-slate-800/30">
              <span className="font-bold text-gray-400 dark:text-slate-500 uppercase text-[11px] tracking-wider self-center">
                Languages
              </span>
              <span className="col-span-2 font-semibold text-slate-700 dark:text-slate-350 leading-relaxed">
                {formatLanguages(languages)}
              </span>
            </div>

            <div className="grid grid-cols-3 py-1 border-b border-gray-50/50 dark:border-slate-800/30">
              <span className="font-bold text-gray-400 dark:text-slate-500 uppercase text-[11px] tracking-wider self-center">
                Currencies
              </span>
              <span className="col-span-2 font-semibold text-slate-700 dark:text-slate-350 leading-relaxed">
                {formatCurrencies(currencies)}
              </span>
            </div>

            <div className="grid grid-cols-3 py-1 border-b border-gray-50/50 dark:border-slate-800/30">
              <span className="font-bold text-gray-400 dark:text-slate-500 uppercase text-[11px] tracking-wider self-center">
                Top-Level Domain
              </span>
              <span className="col-span-2 font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                {tld ? tld.join(", ") : "N/A"}
              </span>
            </div>

            <div className="grid grid-cols-3 py-1 border-b border-gray-50/50 dark:border-slate-800/30">
              <span className="font-bold text-gray-400 dark:text-slate-500 uppercase text-[11px] tracking-wider self-center">
                Timezones
              </span>
              <span className="col-span-2 font-semibold text-slate-700 dark:text-slate-350 tracking-wider">
                {timezones ? timezones.slice(0, 3).join(", ") : "N/A"}
                {timezones && timezones.length > 3 && " ..."}
              </span>
            </div>

            <div className="grid grid-cols-3 py-1">
              <span className="font-bold text-gray-400 dark:text-slate-500 uppercase text-[11px] tracking-wider self-center">
                Continent
              </span>
              <span className="col-span-2 font-semibold text-slate-700 dark:text-slate-350">
                {continents ? continents.join(", ") : "N/A"}
              </span>
            </div>
          </div>

          {/* Borders Badges Section */}
          <div className="pt-6 border-t border-gray-100 dark:border-slate-800/80">
            <h4 id="borders-section-heading" className="text-xs font-black tracking-widest text-gray-400 dark:text-slate-500 uppercase mb-3">
              Bordering Countries
            </h4>
            {borders && borders.length > 0 ? (
              <div id="borders-grid" className="flex flex-wrap gap-2.5">
                {borders.map((borderCode) => {
                  const upperBorder = borderCode.toUpperCase();
                  return (
                    <BorderCountry
                      key={upperBorder}
                      code={upperBorder}
                      name={borderNames[upperBorder]}
                      onNavigate={onNavigate}
                    />
                  );
                })}
              </div>
            ) : (
              <p id="no-borders-text" className="text-xs font-semibold text-gray-400 dark:text-slate-500 italic">
                This country has no bordering land boundaries.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Google Maps Geographic Visualizer */}
      <motion.div
        id="country-geographic-map-section"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mt-12 bg-white dark:bg-slate-800/40 border border-gray-150/40 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
              <MapPin size={22} className="animate-bounce" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 tracking-tight">
                Geographic Map Explorer
              </h3>
              <p className="text-xs text-gray-400 dark:text-slate-500">
                Live location preview of {name.common} powered by Google Maps
              </p>
            </div>
          </div>

          {/* Map Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Map Type Switchers */}
            <div className="inline-flex rounded-xl bg-gray-50 dark:bg-slate-900/40 p-1 border border-gray-100 dark:border-slate-800">
              <button
                onClick={() => setMapType("m")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  mapType === "m"
                    ? "bg-white text-indigo-600 dark:bg-slate-800 dark:text-indigo-400 shadow-xs"
                    : "text-gray-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-205"
                }`}
              >
                Roadmap
              </button>
              <button
                onClick={() => setMapType("k")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  mapType === "k"
                    ? "bg-white text-indigo-600 dark:bg-slate-800 dark:text-indigo-400 shadow-xs"
                    : "text-gray-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-205"
                }`}
              >
                Satellite
              </button>
            </div>

            {/* Zoom presets */}
            <div className="inline-flex rounded-xl bg-gray-50 dark:bg-slate-900/40 p-1 border border-gray-100 dark:border-slate-800 text-xs font-semibold text-gray-500">
              <button
                onClick={() => setZoom(3)}
                className={`px-2.5 py-1.5 rounded-lg cursor-pointer ${zoom === 3 ? "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-xs" : "hover:text-slate-700"}`}
                title="Global Perspective"
              >
                Zoom Out
              </button>
              <button
                onClick={() => setZoom(6)}
                className={`px-2.5 py-1.5 rounded-lg cursor-pointer ${zoom === 6 ? "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-xs" : "hover:text-slate-700"}`}
                title="Country View"
              >
                Country
              </button>
              <button
                onClick={() => setZoom(12)}
                className={`px-2.5 py-1.5 rounded-lg cursor-pointer ${zoom === 12 ? "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-xs" : "hover:text-slate-700"}`}
                title="Capital View"
              >
                Capital
              </button>
            </div>

            {/* External Links */}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                capital && capital.length > 0 ? `${capital[0]}, ${name.common}` : name.common
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl border border-gray-200 hover:border-indigo-200 dark:border-slate-800 dark:hover:border-indigo-950 bg-white hover:bg-indigo-50/25 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            >
              Open in Maps
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        {/* Map View & Coordinates Stats Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
          {/* Coordinates & Location Card */}
          <div className="space-y-4 lg:col-span-1 bg-gray-50/50 dark:bg-slate-900/20 p-5 rounded-2xl border border-gray-100 dark:border-slate-800/40 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="inline-flex px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-black tracking-widest uppercase">
                Geographic Data
              </span>
              <div className="space-y-3 flex flex-row lg:flex-col gap-4 lg:gap-0 lg:space-y-3 flex-wrap">
                <div className="min-w-[120px]">
                  <h4 className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">
                    Coordinates (Lat / Lng)
                  </h4>
                  <p className="text-sm font-mono font-bold text-slate-700 dark:text-slate-350 mt-1">
                    {latlng && latlng.length >= 2
                      ? `${latlng[0].toFixed(4)}°, ${latlng[1].toFixed(4)}°`
                      : "Unknown"}
                  </p>
                </div>
                <div className="min-w-[120px]">
                  <h4 className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">
                    Target Query Focus
                  </h4>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-350 mt-1 font-sans">
                    {capital && capital.length > 0
                      ? `${capital[0]} (Capital)`
                      : `${name.common} (Center)`}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-slate-850 text-xs text-gray-400 dark:text-slate-500 leading-relaxed hidden lg:block">
              Use the control presets above to switch map zoom and map types in real time. Dynamic data synchronizes to focus coordinates.
            </div>
          </div>

          {/* actual native high fidelity map embed */}
          <div className="lg:col-span-3 min-h-[350px] relative rounded-2xl overflow-hidden border border-gray-150/50 dark:border-slate-800/60 shadow-inner bg-slate-100 dark:bg-slate-950">
            <iframe
              id="google-maps-iframe-embed"
              title="Interactive Country Map Locator"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                capital && capital.length > 0 ? `${capital[0]}, ${name.common}` : `${latlng?.[0] || 0},${latlng?.[1] || 0}`
              )}&t=${mapType}&z=${zoom}&ie=UTF8&iwloc=&output=embed`}
              className="absolute inset-0 w-full h-full grayscale-[15%] dark:invert-[90%] dark:hue-rotate-180 transition-all duration-300"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
