"use client";

import { useState, type ReactNode } from "react";
import { useCart, type CartProduct } from "@/components/cart/CartProvider";
import { getDemoProductPrice } from "@/data/demo-product-presentation";
import { ChevronDown } from "lucide-react";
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
  const [expanded, setExpanded] = useState(false);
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
        <div data-lenis-prevent className="min-h-0 lg:overflow-y-auto">
          <div className="flex gap-1 bg-[#f1eee8] px-5 pt-5 pb-4 text-[10px] font-medium uppercase tracking-[0.06em] text-muted">
            <button type="button" onClick={() => setExpanded(true)} aria-controls="product-specifications"
              className="cursor-pointer bg-[#d8d4cd] px-2 py-1 uppercase text-ink">Product</button>
            <button type="button" onClick={() => setExpanded(false)} aria-controls="product-specifications"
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
          <details id="product-specifications" open={expanded} onToggle={(event) => setExpanded(event.currentTarget.open)}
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
        <button
          type="button"
          onClick={() => addItem(product, suggestions)}
          className="mt-4 flex shrink-0 min-h-12 w-full cursor-pointer items-center justify-center rounded-full bg-ink px-5 text-[11px] font-medium uppercase tracking-[0.04em] text-white transition-colors hover:bg-wakefield-green"
        >
          Add to cart · {getDemoProductPrice(product.id)}
        </button>
      </aside>
    </>
  );
}
