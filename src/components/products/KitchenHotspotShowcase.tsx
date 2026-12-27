"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Plus, X, ZoomOut } from "lucide-react";
import type { Product } from "@/types/catalogue";
import type { KitchenHotspot } from "@/data/kitchen-accessories-products";
import { ProductCard } from "./ProductCard";

type KitchenHotspotShowcaseProps = {
  desktopImage: string;
  mobileImage: string;
  hotspots: KitchenHotspot[];
  products: Product[];
};

export function KitchenHotspotShowcase({
  desktopImage,
  mobileImage,
  hotspots,
  products,
}: KitchenHotspotShowcaseProps) {
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedHotspot = hotspots.find((h) => h.id === selectedHotspotId) ?? null;
  const selectedProduct = selectedHotspot
    ? products.find((p) => p.id === selectedHotspot.productId) ?? null
    : null;
  const otherProducts = selectedProduct
    ? products.filter((p) => p.id !== selectedProduct.id).slice(0, 3)
    : [];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalOpen && selectedProduct && !dialog.open) {
      dialog.showModal();
    } else if ((!modalOpen || !selectedProduct) && dialog.open) {
      dialog.close();
    }
  }, [modalOpen, selectedProduct]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
    };
  }, []);

  const handleSelectHotspot = (spotId: string) => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    setSelectedHotspotId(spotId);
    // Let the kitchen image visibly zoom into the selected accessory before opening the modal
    openTimerRef.current = setTimeout(() => {
      setModalOpen(true);
    }, 320);
  };

  const closeModal = () => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    setModalOpen(false);
    setSelectedHotspotId(null);
  };

  const desktopOrigin = selectedHotspot
    ? `${selectedHotspot.desktop.x}% ${selectedHotspot.desktop.y}%`
    : "50% 50%";
  const mobileOrigin = selectedHotspot
    ? `${selectedHotspot.mobile.x}% ${selectedHotspot.mobile.y}%`
    : "50% 50%";

  return (
    <section
      aria-label="Interactive Kitchen Accessories Setup"
      className="relative w-full border-y border-border-stone bg-[#1d201c] text-pure-white"
    >
      {/* Top interactive instruction bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pure-white/10 px-5 py-3 text-xs sm:px-7 lg:px-8">
        <span className="font-medium uppercase tracking-[0.12em] text-pure-white/80">
          Interactive Kitchen Setup — Tap any dot to zoom &amp; view product
        </span>
        {selectedHotspot ? (
          <button
            type="button"
            onClick={closeModal}
            className="inline-flex items-center gap-1.5 text-pure-white/85 underline underline-offset-4 hover:text-pure-white"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Zoom</span>
          </button>
        ) : (
          <span className="text-pure-white/60">{hotspots.length} Featured Mechanisms</span>
        )}
      </div>

      {/* Desktop Full-Viewport 16:9 Hotspot Canvas with smooth zoom-to-hotspot */}
      <div className="relative hidden w-full items-center justify-center overflow-hidden bg-[#181a17] md:flex">
        <div className="relative aspect-[16/9] max-h-[calc(100svh-120px)] w-full overflow-hidden">
          <div
            style={{
              transformOrigin: desktopOrigin,
              transform: selectedHotspot ? "scale(1.85)" : "scale(1)",
            }}
            className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          >
            <Image
              src={desktopImage}
              alt="Full modular kitchen setup with interactive hardware accessories"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15"
            />

            {hotspots.map((spot) => {
              const isActive = spot.id === selectedHotspotId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleSelectHotspot(spot.id)}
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
      </div>

      {/* Mobile Full-Viewport 3:4 Hotspot Canvas with smooth zoom-to-hotspot */}
      <div className="relative block w-full overflow-hidden bg-[#181a17] md:hidden">
        <div className="relative aspect-[3/4] min-h-[68svh] w-full overflow-hidden">
          <div
            style={{
              transformOrigin: mobileOrigin,
              transform: selectedHotspot ? "scale(1.8)" : "scale(1)",
            }}
            className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          >
            <Image
              src={mobileImage}
              alt="Full modular kitchen setup for mobile with interactive hardware accessories"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15"
            />

            {hotspots
              .filter((spot) => spot.showDotOnMobile !== false)
              .map((spot) => {
                const isActive = spot.id === selectedHotspotId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleSelectHotspot(spot.id)}
                    aria-label={`Inspect ${spot.label}`}
                    style={{ left: `${spot.mobile.x}%`, top: `${spot.mobile.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -inset-2 animate-ping rounded-full bg-pure-white/45 [animation-duration:2.4s]"
                    />
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg transition-transform ${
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
      </div>

      {/* Quick-tap accessory strip */}
      <div className="flex items-center gap-2 overflow-x-auto border-t border-pure-white/10 bg-[#171916] px-5 py-3 sm:px-7 lg:px-8">
        {hotspots.map((spot) => {
          const isActive = spot.id === selectedHotspotId;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => handleSelectHotspot(spot.id)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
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

      {/* Compact ProductCard Modal + Other Kitchen Accessories */}
      <dialog
        ref={dialogRef}
        onClose={closeModal}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeModal();
          }
        }}
        aria-labelledby="kitchen-accessory-modal-title"
        className="m-auto w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-sm border border-border-stone bg-warm-white p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-xs"
      >
        {selectedProduct && (
          <div className="flex max-h-[88svh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-border-stone px-5 py-3.5 sm:px-6">
              <p
                id="kitchen-accessory-modal-title"
                className="text-xs font-semibold uppercase tracking-[0.12em] text-wakefield-green"
              >
                {selectedHotspot?.label || "Featured Kitchen Accessory"}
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
              {/* Primary Selected Product Card */}
              <div className="md:col-span-5">
                <ProductCard product={selectedProduct} />
              </div>

              {/* Other Kitchen Accessories in this Setup */}
              <div className="flex flex-col justify-between gap-4 md:col-span-7">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    Other Accessories in This Kitchen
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
          </div>
        )}
      </dialog>
    </section>
  );
}
