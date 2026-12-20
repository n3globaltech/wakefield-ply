"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartProduct } from "@/components/cart/CartProvider";

type FavouritesContextValue = {
  favourites: CartProduct[];
  toggleFavourite: (product: CartProduct) => void;
  removeFavourite: (id: string) => void;
};

const FavouritesContext = createContext<FavouritesContextValue | null>(null);
const storageKey = "wakefield-favourites-v1";

export function useFavourites() {
  const favourites = useContext(FavouritesContext);
  if (!favourites) throw new Error("useFavourites must be used within FavouritesProvider");
  return favourites;
}

export function FavouritesProvider({ children }: { children: React.ReactNode }) {
  const [favourites, setFavourites] = useState<CartProduct[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setFavourites(parsed as CartProduct[]);
      }
    } catch {
      // The list can still be used for this session if storage is unavailable.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(favourites));
    } catch {
      // Keep the current list in memory.
    }
  }, [favourites, hydrated]);

  const toggleFavourite = useCallback((product: CartProduct) => {
    setFavourites((current) =>
      current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : [...current, product]
    );
  }, []);

  const removeFavourite = useCallback((id: string) => {
    setFavourites((current) => current.filter((item) => item.id !== id));
  }, []);

  const value = useMemo(
    () => ({ favourites, toggleFavourite, removeFavourite }),
    [favourites, toggleFavourite, removeFavourite],
  );

  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}
