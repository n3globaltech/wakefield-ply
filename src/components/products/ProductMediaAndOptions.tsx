"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useCart, type CartProduct } from "@/components/cart/CartProvider";
import { getDemoProductPrice } from "@/data/demo-product-presentation";
import { ChevronDown, ShoppingBag } from "lucide-react";
import type { ProductVariant } from "@/types/catalogue";
import { ProductGallery, ProductThumbnails } from "./ProductGallery";
import { ProductDetailOptions } from "./ProductDetailOptions";

type ProductMediaAndOptionsProps = {
  specifications: ReactNode;
  images: string[];
  product: CartProduct;
  suggestions: CartProduct[];
  imageAlt?: string;
  finishes: string[];
  variants?: ProductVariant[];
};

export function ProductMediaAndOptions({
  specifications,
  images,
  product,
  suggestions,
  imageAlt,
  finishes,
  variants,
}: ProductMediaAndOptionsProps) {
  const specificationsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const syncSpecifications = () => {
      if (specificationsRef.current) specificationsRef.current.open = desktop.matches;
    };

    syncSpecifications();
    desktop.addEventListener("change", syncSpecifications);
    return () => desktop.removeEventListener("change", syncSpecifications);
  }, []);

  const { addItem } = useCart();
  const [finishIndex, setFinishIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <ProductGallery
        images={images}
        productName={product.name}
        imageAlt={imageAlt}
        activeIndex={activeIndex}
        className="order-1 min-w-0 lg:order-none"
      />

      <aside id="product-options" className="order-2 flex w-full min-w-0 flex-col lg:order-none lg:max-h-[calc(100svh-156px)]">
        <ProductThumbnails
          images={images}
          productName={product.name}
          activeIndex={activeIndex}
          onActiveIndexChange={(index) => {
            setActiveIndex(index);
            if (index < finishes.length) setFinishIndex(index);
          }}
        />
        <div data-lenis-prevent className="min-h-0 bg-[#f1eee8] lg:overflow-y-auto">
          <div className="hidden lg:flex gap-1 bg-[#f1eee8] px-5 pt-5 pb-4 text-[10px] font-medium uppercase tracking-[0.06em] text-muted">
            <button type="button" onClick={() => specificationsRef.current?.setAttribute("open", "")} aria-controls="product-specifications"
              className="cursor-pointer bg-[#d8d4cd] px-2 py-1 uppercase text-ink">Product</button>
            <button type="button" onClick={() => specificationsRef.current?.removeAttribute("open")} aria-controls="product-specifications"
              className="cursor-pointer px-2 py-1 uppercase hover:text-ink">Materials</button>
          </div>
          <ProductDetailOptions
            finishes={finishes}
            variants={variants}
            selectedFinishIndex={finishIndex}
            onSelectFinish={(index) => {
              setFinishIndex(index);
              setActiveIndex(index < images.length ? index : 0);
            }}
          />
          <details id="product-specifications" ref={specificationsRef}
            className="group border-t border-ink/10 bg-[#f1eee8]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-5 py-4 text-[13px] font-medium [&::-webkit-details-marker]:hidden">
              View dimensions &amp; specifications
              <ChevronDown aria-hidden="true" size={16} className="shrink-0 transition-transform group-open:rotate-180" />
            </summary>
            <div className="px-5 pb-4">
              {specifications}
            </div>
          </details>
        </div>
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-ink/10 bg-warm-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:contents">
          <div className="shrink-0 lg:hidden">
            <p className="text-[11px] text-muted">Sample price</p>
            <p className="text-xl font-semibold tracking-tight">{getDemoProductPrice(product.id)}</p>
          </div>
          <button
            type="button"
            onClick={() => addItem(product, suggestions)}
            className="flex min-h-12 w-full shrink cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-3 text-sm font-semibold text-white transition-colors hover:bg-wakefield-green lg:mt-4 lg:shrink-0 lg:px-5 lg:text-[11px] lg:font-medium lg:uppercase lg:tracking-[0.04em]"
          >
            <ShoppingBag size={18} aria-hidden="true" className="lg:hidden" />
            <span>Add to cart<span className="hidden lg:inline"> · {getDemoProductPrice(product.id)}</span></span>
          </button>
        </div>
      </aside>
    </>
  );
}
