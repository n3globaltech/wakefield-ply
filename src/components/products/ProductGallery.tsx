"use client";

import { useState } from "react";
import Image from "next/image";

type ProductGalleryProps = {
  images: string[];
  productName: string;
  imageAlt?: string;
  isPlaceholder?: boolean;
};

export function ProductGallery({
  images,
  productName,
  imageAlt,
  isPlaceholder = false,
}: ProductGalleryProps) {
  const safeImages =
    images.length > 0 ? images : ["/images/categories/plywood/plywood-cover.jpg"];
  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = safeImages[activeIndex] || safeImages[0];
  const isSvg = currentImage.endsWith(".svg");

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-border-stone bg-soft-stone">
        <Image
          src={currentImage}
          alt={imageAlt || productName}
          fill
          unoptimized={isSvg}
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {isPlaceholder && (
        <p className="text-[12px] leading-[1.45] text-muted">
          Illustrative category placeholder visual — actual SKU photography and
          finish samples are available on enquiry.
        </p>
      )}

      {safeImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {safeImages.map((src, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={`${src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View image ${index + 1} of ${productName}`}
                className={`relative aspect-[4/3] overflow-hidden rounded-[3px] border transition-colors ${
                  active
                    ? "border-wakefield-green ring-1 ring-wakefield-green"
                    : "border-border-stone hover:border-wakefield-green/60"
                }`}
              >
                <Image
                  src={src}
                  alt={`${productName} view ${index + 1}`}
                  fill
                  unoptimized={src.endsWith(".svg")}
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
