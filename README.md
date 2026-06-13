# WorldExplorer — World Countries Information Platform

WorldExplorer is a premium single-page atlas application that lets users discover, search, filter, and bookmark countries from around the world. It integrates with the REST Countries API and is built with React, Vite, and Tailwind CSS.

---

## 🚀 Key Features

- **🌐 Live REST Countries API Integration**: Downloads full up-to-date geography catalogs instantly from `/all` and `/alpha/{code}` REST endpoints.
- **⚡ Advanced Core Client Filter Engine**: Search by common name, official name, or capital, combined with fast region pill filters.
- **🎛️ Multi-Property Sorting**: Sort countries alphabetically, or sort dynamically by descending/ascending population and surface area.
- **🕒 Debounced Searches**: Keeps input operations highly smooth by debouncing key input events by 300ms.
- **❤️ Favorites Bookmarking System**: Save/remove bookmarked countries locally. Includes a **Clear All** function.
- **🎭 High-Contrast Dark Mode Toggle**: Toggle theme dynamically with dark mode styling, and persistent preference memory inside LocalStorage.
- **📱 Fully Responsive Display Grids**: Adapts beautifully to standard mobile, tablet, laptop, and desktop screen sizes.
- **✨ Micro-Interactions**: Features custom physical bounce effects on hover and click actions using Framer Motion (`motion/react`).
- **🔗 Deep Link Syncing**: Syncs filter values representing active queries, regions, and sort states in standard URL parameters.

---

## 🗂️ Folder Structure

```text
world-explorer/
├── app/
│   ├── layout.tsx         # App layout scaffolding representation
│   ├── page.tsx           # Home component view
│   ├── globals.css        # Core stylesheet mappings
│   ├── loading.tsx        # Dynamic loading state boundaries
│   ├── error.tsx          # Dynamic error state boundary page
│   ├── not-found.tsx      # Standard 404 pages
│   ├── country/
│   │   └── [cca3]/
│   │       ├── page.tsx   # Detailed Country display board
│   │       └── loading.tsx
│   └── favorites/
│       └── page.tsx       # Saved bookmarks list
│
├── components/
│   ├── CountryCard.tsx    # Card displaying name, capital, population, region
│   ├── SearchBar.tsx      # Search bar with search icon and clear button
│   ├── RegionFilter.tsx   # Region filter pills list
│   ├── SortDropdown.tsx   # Sort selection dropdown with icon
│   ├── FavoriteButton.tsx # Heart toggle animated button
│   ├── Loading.tsx        # Custom bones skeleton loading states
│   ├── ErrorMessage.tsx   # Error panel with manual reload triggers
│   ├── StatCard.tsx       # Metadata statistcs blocks
│   ├── BorderCountry.tsx  # Border country link badge
│   └── CountriesClient.tsx# Active search, region, and sort compiler
│
├── hooks/
│   ├── useFavorites.ts    # Custom reactive hooks for bookmarks
│   └── useDebounce.ts     # Input debounce utility hooks
│
├── lib/
│   └── api.ts             # API request wrappers
│
├── types/
│   └── index.ts           # Strict type declarations
│
├── utils/
│   └── formatters.ts      # Number, area, and list string helpers
│
└── public/
```

---

## 🛠️ Installation & Setup

1. **Clone & Install Dependencies**:
   ```bash
   npm install
   ```

2. **Launch Live Development Session**:
   ```bash
   npm run dev
   ```
   Runs Vite dev server at `http://localhost:3000`.

3. **Check Quality with Linter**:
   ```bash
   npm run lint
   ```

4. **Verify Production Compilation**:
   ```bash
   npm run build
   ```
   Compiles assets to `/dist` directories.

---

## 🏗️ Technical Stack Details

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Interactions**: Framer Motion (`motion/react`)
- **Icons**: Lucide React
- **Core API**: REST Countries API v3.1
