import { useState, useEffect } from "react";

const FAVORITES_KEY = "worldexplorer_favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse favorites from localStorage:", e);
    }
  }, []);

  // Update localStorage helper
  const saveFavorites = (newFavorites: string[]) => {
    try {
      setFavorites(newFavorites);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      // Dispatch storage event so other components know (if multi-comp state is active)
      window.dispatchEvent(new Event("storage_favorites_updated"));
    } catch (e) {
      console.error("Failed to save favorites to localStorage:", e);
    }
  };

  // Listen to other components' changes in case of same-page multi-component updates
  useEffect(() => {
    const handleUpdate = () => {
      try {
        const stored = localStorage.getItem(FAVORITES_KEY);
        if (stored) {
          setFavorites(JSON.parse(stored));
        } else {
          setFavorites([]);
        }
      } catch (e) {
        console.error(e);
      }
    };
    window.addEventListener("storage_favorites_updated", handleUpdate);
    return () => {
      window.removeEventListener("storage_favorites_updated", handleUpdate);
    };
  }, []);

  const toggleFavorite = (cca3: string) => {
    const upperCca3 = cca3.toUpperCase();
    if (favorites.includes(upperCca3)) {
      saveFavorites(favorites.filter((code) => code !== upperCca3));
    } else {
      saveFavorites([...favorites, upperCca3]);
    }
  };

  const isFavorite = (cca3: string): boolean => {
    return favorites.includes(cca3.toUpperCase());
  };

  const clearFavorites = () => {
    saveFavorites([]);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
  };
}
