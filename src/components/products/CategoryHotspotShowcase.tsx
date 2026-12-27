"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Plus, X } from "lucide-react";
import type { Product } from "@/types/catalogue";
import type { CategoryHotspot } from "@/data/category-showcases";
import { ProductCard } from "./ProductCard";

type CategoryHotspotShowcaseProps = {
  categoryName: string;
  title: string;
  desktopImage: string;
  mobileImage: string;
  hotspots: CategoryHotspot[];
  products: Product[];
};

export function CategoryHotspotShowcase({
  categoryName,
  title,
  desktopImage,
  mobileImage,
  hotspots,
  products,
}: CategoryHotspotShowcaseProps) {
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(null);

  const selectedHotspot = hotspots.find((h) => h.id === selectedHotspotId) ?? null;
  const selectedProduct = selectedHotspot
    ? products.find((p) => p.id === selectedHotspot.productId) ?? null
    : null;
  const otherProducts = selectedProduct
    ? products.filter((p) => p.id !== selectedProduct.id).slice(0, 3)
    : [];

  useEffect(() => {
    if (!selectedProduct) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedHotspotId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProduct]);

  const closeModal = () => {
    setSelectedHotspotId(null);
  };

  return (
    <section
      aria-label={title}
      className="relative w-full border-b border-border-stone bg-[#181a17] text-pure-white"
    >
      {/* Top Heading overlaid cleanly above the showcase image, below transparent navbar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 bg-gradient-to-b from-black/65 via-black/25 to-transparent px-5 pb-16 pt-20 sm:px-7 sm:pt-24 lg:px-10 lg:pt-24">
        <h1 className="text-[clamp(56px,9.5vw,152px)] font-black uppercase leading-[0.8] tracking-[-0.07em] text-pure-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.4)]">
          {categoryName}
        </h1>
      </div>

      {/* Desktop Full-Viewport 16:9 Hotspot Canvas */}
      <div className="relative hidden w-full items-center justify-center overflow-hidden bg-[#181a17] md:flex">
        <div className="relative aspect-[16/9] max-h-[100svh] w-full overflow-hidden">
          <Image
            src={desktopImage}
            alt={title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10"
          />

          {hotspots.map((spot) => {
            const isActive = spot.id === selectedHotspotId;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedHotspotId(spot.id)}
                aria-label={`Inspect ${spot.label}`}
                style={{ left: `${spot.desktop.x}%`, top: `${spot.desktop.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className="absolute -inset-2 animate-ping rounded-full bg-pure-white/45 [animation-duration:2.4s]"
                />
                <span
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg transition-transform duration-200 group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-pure-white ${
                    isActive
                      ? "scale-110 border-pure-white bg-wakefield-green text-pure-white"
                      : "border-pure-white bg-ink/85 text-pure-white backdrop-blur-sm"
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-sm bg-ink/90 px-2.5 py-1 text-[11px] font-medium tracking-wide text-pure-white opacity-0 shadow-md backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {spot.shortTag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Full-Viewport 3:4 Hotspot Canvas */}
      <div className="relative block w-full overflow-hidden bg-[#181a17] md:hidden">
        <div className="relative aspect-[3/4] min-h-[72svh] w-full overflow-hidden">
          <Image
            src={mobileImage}
            alt={title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10"
          />

          {hotspots
            .filter((spot) => spot.showDotOnMobile !== false)
            .map((spot) => {
              const isActive = spot.id === selectedHotspotId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedHotspotId(spot.id)}
                  aria-label={`Inspect ${spot.label}`}
                  style={{ left: `${spot.mobile.x}%`, top: `${spot.mobile.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -inset-2 animate-ping rounded-full bg-pure-white/45 [animation-duration:2.4s]"
                  />
                  <span
                    className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg transition-transform duration-200 ${
                      isActive
                        ? "scale-110 border-pure-white bg-wakefield-green text-pure-white"
                        : "border-pure-white bg-ink/85 text-pure-white backdrop-blur-sm"
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </button>
              );
            })}
        </div>
      </div>

      {/* Quick-tap pill strip */}
      <div className="flex items-center gap-2 overflow-x-auto border-t border-pure-white/10 bg-[#171916] px-5 py-3 sm:px-7 lg:px-8">
        {hotspots.map((spot) => {
          const isActive = spot.id === selectedHotspotId;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelectedHotspotId(spot.id)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                isActive
                  ? "border-wakefield-green bg-wakefield-green text-pure-white"
                  : "border-pure-white/20 bg-pure-white/5 text-pure-white/85 hover:border-pure-white/50 hover:bg-pure-white/10"
              }`}
            >
              {spot.label}
            </button>
          );
        })}
      </div>

      {/* Smoothly Animated ProductCard Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            key="category-hotspot-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-hotspot-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              key={selectedProduct.id}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[88svh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-border-stone bg-warm-white text-ink shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-border-stone px-5 py-3.5 sm:px-6">
                <p
                  id="category-hotspot-modal-title"
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-wakefield-green"
                >
                  {selectedHotspot?.label || "Featured Product"}
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close product modal"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-stone text-ink transition-colors hover:bg-soft-stone"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 overflow-y-auto p-5 sm:p-6 md:grid-cols-12">
                <div className="md:col-span-5">
                  <ProductCard product={selectedProduct} />
                </div>
                <div className="flex flex-col justify-between gap-4 md:col-span-7">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      Other Products in This Range
                    </h3>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {otherProducts.map((item) => (
                        <div key={item.id} className="min-w-0">
                          <ProductCard product={item} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
