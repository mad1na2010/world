export interface Name {
  common: string;
  official: string;
  nativeName?: Record<string, { official: string; common: string }>;
}

export interface Flags {
  png: string;
  svg: string;
  alt?: string;
}

export interface Currencies {
  [currencyCode: string]: {
    name: string;
    symbol: string;
  };
}

export interface Languages {
  [languageCode: string]: string;
}

export interface Country {
  name: Name;
  flags: Flags;
  population: number;
  area: number;
  region: string;
  subregion: string;
  capital?: string[];
  languages?: Languages;
  currencies?: Currencies;
  borders?: string[];
  latlng: number[];
  cca3: string;
  tld?: string[];
  timezones: string[];
  continents: string[];
}
