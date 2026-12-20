"use client";

import { Heart } from "lucide-react";
import { useFavourites } from "@/components/favourites/FavouritesProvider";
import type { CartProduct } from "@/components/cart/CartProvider";

export function SaveProductButton({ product, dark = false, inline = false }: { product: CartProduct; dark?: boolean; inline?: boolean }) {
  const { favourites, toggleFavourite } = useFavourites();
  const saved = favourites.some((item) => item.id === product.id);

  return (
    <button
      type="button"
      aria-label={saved ? `Remove ${product.name} from favourites` : `Add ${product.name} to favourites`}
      aria-pressed={saved}
      onClick={() => toggleFavourite(product)}
      className={`${inline ? "inline-flex min-h-10 items-center gap-2 text-[13px] text-ink hover:text-wakefield-green" : `absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full ${dark ? "text-ink focus-visible:outline-ink" : "text-white focus-visible:outline-white"}`} bg-transparent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2`}
    >
      <Heart className="h-[17px] w-[17px]" fill={saved ? "currentColor" : "none"} aria-hidden="true" />
      {inline && <span>{saved ? "Saved to favourites" : "Add to favourites"}</span>}
    </button>
  );
}
