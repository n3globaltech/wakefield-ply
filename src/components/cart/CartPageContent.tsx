"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatCartPrice, useCart } from "./CartProvider";

export function CartPageContent() {
  const { items, removeItem, setQuantity, openQuote } = useCart();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!items.length) {
    return (
      <div className="mx-auto flex min-h-[50svh] max-w-[760px] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[38px] font-medium tracking-[-0.05em]">Your cart is empty</h1>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
          Explore our product ranges and add items to build a quote list.
        </p>
        <Link
          href="/products"
          className="mt-7 inline-flex min-h-12 items-center rounded-full bg-ink px-7 text-[11px] font-medium uppercase tracking-[0.05em] text-white hover:bg-wakefield-green"
        >
          Explore products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.7fr)] lg:gap-16 lg:px-14">
      <section>
        <div className="mb-7 flex items-end justify-between border-b border-border-stone pb-5">
          <h1 className="text-[38px] font-medium tracking-[-0.05em] sm:text-[48px]">Your cart</h1>
          <span className="text-[12px] text-muted">{itemCount} items</span>
        </div>
        <div className="divide-y divide-border-stone">
          {items.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-[100px_minmax(0,1fr)_auto] gap-4 py-5 sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:gap-6"
            >
              <Link href={`/product/${item.slug}`} className="relative aspect-[4/5] bg-[#f1eee8]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  unoptimized={item.image.endsWith(".svg")}
                  sizes="140px"
                  className="object-contain p-3"
                />
              </Link>
              <div className="flex flex-col justify-between py-1">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-muted">
                    {item.category}
                  </p>
                  <Link
                    href={`/product/${item.slug}`}
                    className="mt-1 block text-[16px] font-medium hover:text-wakefield-green sm:text-[18px]"
                  >
                    {item.name}
                  </Link>
                  {item.brand && <p className="mt-1 text-[12px] text-muted">{item.brand}</p>}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="inline-flex h-9 items-center gap-3 border border-border-stone px-2">
                    <button
                      type="button"
                      onClick={() => setQuantity(item.id, item.quantity - 1)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="p-1"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-4 text-center text-[12px]">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="p-1"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.05em] text-muted hover:text-ink"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </div>
              <p className="pt-1 text-[13px] font-medium">{formatCartPrice(item.price * item.quantity)}</p>
            </article>
          ))}
        </div>
      </section>

      <aside className="h-fit bg-[#f1eee8] p-6 sm:p-8 lg:sticky lg:top-28">
        <h2 className="text-[18px] font-medium">Quote summary</h2>
        <div className="mt-5 flex justify-between border-t border-ink/10 pt-4 text-[13px]">
          <span>Estimated total</span>
          <span className="font-medium">{formatCartPrice(total)}</span>
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-muted">
          These are indicative sample prices only. Final pricing and availability will be confirmed by the Wakefield team.
        </p>
        <button
          type="button"
          onClick={openQuote}
          className="mt-6 flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.05em] text-white transition-colors hover:bg-wakefield-green"
        >
          Request a quote
        </button>
        <Link
          href="/products"
          className="mt-4 block text-center text-[11px] font-medium uppercase tracking-[0.04em] text-muted underline underline-offset-4 hover:text-ink"
        >
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}
