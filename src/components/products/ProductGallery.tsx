"use client";

import Image from "next/image";

type ProductGalleryProps = {
  images: string[];
  productName: string;
  imageAlt?: string;
  isPlaceholder?: boolean;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  className?: string;
};

export function ProductGallery({
  images,
  productName,
  imageAlt,
  isPlaceholder = false,
  activeIndex,
  onActiveIndexChange,
  className = "",
}: ProductGalleryProps) {
  const safeImages =
    images.length > 0 ? images : ["/images/categories/plywood/plywood-cover.jpg"];
  const currentImage = safeImages[activeIndex] || safeImages[0];
  const isSvg = currentImage.endsWith(".svg");
  const isTransparentLockCutout = currentImage.includes("-cutout");

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f3f0e9] sm:aspect-[5/4]">
        <Image
          src={currentImage}
          alt={imageAlt || productName}
          fill
          unoptimized={isSvg}
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className={isTransparentLockCutout ? "object-contain p-5 sm:p-8" : "object-cover"}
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
                onClick={() => onActiveIndexChange(index)}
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
                  className={src.includes("-cutout") ? "object-contain p-1" : "object-cover"}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
