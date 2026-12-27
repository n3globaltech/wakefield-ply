"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProductVariant } from "@/types/catalogue";
import { ProductGallery } from "./ProductGallery";
import { ProductDetailOptions } from "./ProductDetailOptions";

type ProductMediaAndOptionsProps = {
  images: string[];
  productName: string;
  imageAlt?: string;
  finishes: string[];
  variants?: ProductVariant[];
};

export function ProductMediaAndOptions({
  images,
  productName,
  imageAlt,
  finishes,
  variants,
}: ProductMediaAndOptionsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <ProductGallery
        images={images}
        productName={productName}
        imageAlt={imageAlt}
        activeIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
        className="order-1 lg:order-none"
      />

      <aside id="product-options" className="order-3 self-center bg-[#f1eee8] lg:order-none">
        <div className="flex gap-1 px-5 pt-4 text-[10px] font-medium uppercase tracking-[0.06em] text-muted">
          <Link href="#product-specifications" className="bg-[#d8d4cd] px-2 py-1 text-ink">Product</Link>
          <Link href="#product-options" className="px-2 py-1 hover:text-ink">Materials</Link>
        </div>
        <ProductDetailOptions
          finishes={finishes}
          variants={variants}
          selectedFinishIndex={activeIndex}
          onSelectFinish={setActiveIndex}
        />
      </aside>
    </>
  );
}
