import { Currencies, Languages } from "../types";

export function formatNumber(num: number): string {
  if (num === undefined || num === null) return "N/A";
  return new Intl.NumberFormat().format(num);
}

export function formatArea(area: number): string {
  if (area === undefined || area === null) return "N/A";
  return `${new Intl.NumberFormat().format(area)} km²`;
}

export function formatLanguages(languages?: Languages): string {
  if (!languages) return "N/A";
  return Object.values(languages).join(", ");
}

export function formatCurrencies(currencies?: Currencies): string {
  if (!currencies) return "N/A";
  return Object.values(currencies)
    .map((c) => `${c.name} (${c.symbol || ""})`)
    .join(", ");
}
