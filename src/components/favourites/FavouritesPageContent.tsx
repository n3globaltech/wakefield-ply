"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { formatCartPrice, useCart } from "@/components/cart/CartProvider";
import { useFavourites } from "./FavouritesProvider";

export function FavouritesPageContent() {
  const { favourites, removeFavourite } = useFavourites();
  const { addItem } = useCart();

  if (!favourites.length) {
    return (
      <div className="mx-auto flex min-h-[50svh] max-w-[760px] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[38px] font-medium tracking-[-0.05em]">Your favourites are empty</h1>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">Save products using the heart icon to find them here.</p>
        <Link href="/products" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-ink px-7 text-[11px] font-medium uppercase tracking-[0.05em] text-white hover:bg-wakefield-green">Explore products</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.7fr)] lg:gap-16 lg:px-14">
      <section>
        <div className="mb-7 flex items-end justify-between border-b border-border-stone pb-5">
          <h1 className="text-[38px] font-medium tracking-[-0.05em] sm:text-[48px]">Your favourites</h1>
          <span className="text-[12px] text-muted">{favourites.length} items</span>
        </div>
        <div className="divide-y divide-border-stone">
          {favourites.map((item) => (
            <article key={item.id} className="grid grid-cols-[100px_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:gap-6">
              <Link href={`/product/${item.slug}`} className="relative aspect-[4/5] bg-[#f1eee8]">
                <Image src={item.image} alt={item.name} fill unoptimized={item.image.endsWith(".svg")} sizes="140px" className="object-contain p-3" />
              </Link>
              <div className="flex flex-col justify-between py-1">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-muted">{item.category}</p>
                  <Link href={`/product/${item.slug}`} className="mt-1 block text-[16px] font-medium hover:text-wakefield-green sm:text-[18px]">{item.name}</Link>
                  {item.brand && <p className="mt-1 text-[12px] text-muted">{item.brand}</p>}
                  <p className="mt-2 text-[13px]">{formatCartPrice(item.price)}</p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <button type="button" onClick={() => addItem(item)} className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.05em] text-wakefield-green hover:text-ink">
                    <ShoppingBag className="h-4 w-4" /> Add to cart
                  </button>
                  <button type="button" onClick={() => removeFavourite(item.id)} className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.05em] text-muted hover:text-ink">
                    <Trash2 className="h-4 w-4" /> Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <aside className="h-fit bg-[#f1eee8] p-6 sm:p-8 lg:sticky lg:top-28">
        <h2 className="text-[18px] font-medium">Saved products</h2>
        <p className="mt-5 border-t border-ink/10 pt-4 text-[13px] text-muted">{favourites.length} products saved for later.</p>
        <Link href="/cart" className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.05em] text-white hover:bg-wakefield-green">View cart</Link>
        <Link href="/products" className="mt-4 block text-center text-[11px] font-medium uppercase tracking-[0.04em] text-muted underline underline-offset-4 hover:text-ink">Continue shopping</Link>
      </aside>
    </div>
  );
}
