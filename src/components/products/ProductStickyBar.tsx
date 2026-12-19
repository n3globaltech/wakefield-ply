"use client";

import { useEffect, useState } from "react";
import { getDemoProductPrice } from "@/data/demo-product-presentation";
import { useCart, type CartProduct } from "@/components/cart/CartProvider";

type ProductStickyBarProps = {
  productId: string;
  productName: string;
  brandName?: string;
  product: CartProduct;
  suggestions: CartProduct[];
};

export function ProductStickyBar({ productId, productName, brandName, product, suggestions }: ProductStickyBarProps) {
  const [showBottomBar, setShowBottomBar] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    const updatePosition = () => setShowBottomBar(window.scrollY > 240);
    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    return () => window.removeEventListener("scroll", updatePosition);
  }, []);

  return (
    <div className="relative z-30 h-[58px]">
      <div className={`${showBottomBar ? "fixed bottom-0 left-0 right-0 shadow-[0_-8px_30px_rgba(17,19,17,0.08)]" : "absolute inset-0"} grid min-h-[58px] grid-cols-[1fr_auto] items-center gap-4 border-y border-border-stone bg-[#f3f0e9]/95 px-5 backdrop-blur sm:px-8 lg:grid-cols-[1fr_1fr_minmax(220px,0.65fr)] lg:px-8`}>
        <p className="truncate text-[16px] font-medium tracking-[-0.02em] text-ink sm:text-[19px]">
          {productName}
        </p>
        <p className="hidden items-center gap-3 text-[13px] text-ink lg:flex">
          <span className="h-5 w-5 border border-ink/15 bg-[#a47d5d]" aria-hidden="true" />
          {brandName ? `${brandName} · sample finish` : "Sample finish · confirm availability"}
        </p>
        <button
          type="button"
          onClick={() => addItem(product, suggestions)}
          className="inline-flex min-h-10 items-center justify-center rounded-full bg-ink px-7 text-[11px] font-medium uppercase tracking-[0.04em] text-white transition-colors hover:bg-wakefield-green sm:min-h-12"
        >
          Add to cart · {getDemoProductPrice(productId)}
        </button>
      </div>
    </div>
  );
}
