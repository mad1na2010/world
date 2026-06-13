import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import countries from "world-countries";

const app = express();
const PORT = 3000;

let mappedCountries: any[] = [];
let populationMap: Record<string, number> = {};
let isLoaded = false;

// Pre-fetch population mapping on startup and compile the 250 countries
async function fetchPopulationsAndCompile() {
  try {
    const res = await fetch("https://raw.githubusercontent.com/samayo/country-json/master/src/country-by-population.json");
    if (res.ok) {
      const list = await res.json() as { country: string; population: number }[];
      for (const item of list) {
        if (item.country && typeof item.population === "number") {
          populationMap[item.country.toLowerCase()] = item.population;
        }
      }
      console.log(`Loaded ${Object.keys(populationMap).length} populations from samayo backup database.`);
    }
  } catch (err: any) {
    console.warn("Could not retrieve live populations on startup, utilizing local density estimations:", err.message);
  }

  // Pre-map all 250 countries for instantly serving from in-memory array
  mappedCountries = countries.map((c: any) => {
    const commonName = c.name?.common || "";
    const officialName = c.name?.official || "";
    const cca2 = (c.cca2 || "").toLowerCase();

    // Resolve population
    let pop = populationMap[commonName.toLowerCase()] || populationMap[officialName.toLowerCase()];
    if (!pop) {
      // Fuzzy key search
      const matchedKey = Object.keys(populationMap).find(
        (k) => commonName.toLowerCase().includes(k) || k.includes(commonName.toLowerCase())
      );
      if (matchedKey) {
        pop = populationMap[matchedKey];
      }
    }
    if (!pop || typeof pop !== "number") {
      // Area density estimation: Area * region density factor
      const density = c.region === "Asia" ? 148 : c.region === "Europe" ? 112 : 68;
      pop = Math.max(12000, Math.round((c.area || 45000) * density));
    }

    return {
      ...c,
      flags: {
        png: `https://flagcdn.com/w320/${cca2}.png`,
        svg: `https://flagcdn.com/${cca2}.svg`,
        alt: `Flag of ${commonName}`
      },
      continents: [c.region || "Unknown"],
      population: pop
    };
  });

  isLoaded = true;
  console.log(`Pre-compiled ${mappedCountries.length} countries catalog inside in-memory proxy database.`);
}

// Trigger loading on boot
fetchPopulationsAndCompile();

app.use(express.json());

// API Proxy Route - Get All Countries
app.get("/api/countries", async (req, res) => {
  try {
    if (!isLoaded) {
      await fetchPopulationsAndCompile();
    }
    res.json(mappedCountries);
  } catch (error: any) {
    console.error("Failed to construct mapped countries list:", error.message);
    res.status(500).json({ error: "Failed to compile country catalogue" });
  }
});

// API Proxy Route - Get Country by Alpha code
app.get("/api/countries/alpha/:code", async (req, res) => {
  const { code } = req.params;
  try {
    if (!isLoaded) {
      await fetchPopulationsAndCompile();
    }
    const matched = mappedCountries.find(
      (c) => c.cca3?.toUpperCase() === code.toUpperCase()
    );
    if (matched) {
      res.json([matched]);
    } else {
      res.status(404).json({ error: `Country with alpha code "${code}" not found` });
    }
  } catch (error: any) {
    console.error(`Error looking up country ${code}:`, error.message);
    res.status(500).json({ error: "Failed to look up country details" });
  }
});

// API Proxy Route - Search Countries by Name
app.get("/api/countries/name/:name", async (req, res) => {
  const { name } = req.params;
  try {
    if (!isLoaded) {
      await fetchPopulationsAndCompile();
    }
    const keyword = name.toLowerCase().trim();
    const matched = mappedCountries.filter(
      (c) =>
        c.name?.common?.toLowerCase().includes(keyword) ||
        c.name?.official?.toLowerCase().includes(keyword)
    );
    res.json(matched);
  } catch (error: any) {
    console.error(`Error searching countries by name "${name}":`, error.message);
    res.status(500).json({ error: "Failed to search country database" });
  }
});

// Vite middleware for dev mode, static folder serve for production
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express application active on server port ${PORT}`);
  });
}

setupVite();

