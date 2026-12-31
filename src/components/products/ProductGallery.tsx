"use client";

import Image from "next/image";

type ProductGalleryProps = {
  images: string[];
  productName: string;
  imageAlt?: string;
  isPlaceholder?: boolean;
  activeIndex: number;
  className?: string;
};

export function ProductGallery({
  images,
  productName,
  imageAlt,
  isPlaceholder = false,
  activeIndex,
  className = "",
}: ProductGalleryProps) {
  const safeImages =
    images.length > 0 ? images : ["/images/categories/plywood/plywood-cover.jpg"];
  const currentImage = safeImages[activeIndex] || safeImages[0];
  const isSvg = currentImage.endsWith(".svg");
  const isTransparentLockCutout = currentImage.includes("-cutout");

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="relative aspect-square max-h-[55svh] w-full overflow-hidden bg-[#f3f0e9] lg:aspect-auto lg:max-h-none lg:flex-1">
        <Image
          src={currentImage}
          alt={imageAlt || productName}
          fill
          unoptimized={isSvg}
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className={isTransparentLockCutout ? "object-contain p-5 sm:p-6" : "object-cover"}
        />
      </div>

      {isPlaceholder && (
        <p className="text-[12px] leading-[1.45] text-muted">
          Illustrative category placeholder visual — actual SKU photography and
          finish samples are available on enquiry.
        </p>
      )}
    </div>
  );
}

export function ProductThumbnails({
  images, productName, activeIndex, onActiveIndexChange,
}: Pick<ProductGalleryProps, "images" | "productName" | "activeIndex"> & {
  onActiveIndexChange: (index: number) => void;
}) {
  if (images.length < 2) return null;
  return (
    <div className="mb-5 flex justify-center gap-2 p-px lg:justify-start lg:gap-3">
      {images.map((src, index) => {
        const active = index === activeIndex;
        return (
          <button
            key={`${src}-${index}`}
            type="button"
            onClick={() => onActiveIndexChange(index)}
            aria-pressed={active}
            aria-label={`View image ${index + 1} of ${productName}`}
            className={`relative aspect-[4/3] w-[25%] min-w-0 max-w-[140px] cursor-pointer overflow-hidden lg:w-[32%] lg:max-h-[11svh] rounded-[3px] border transition-colors ${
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
  );
}
