"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProductVariant } from "@/types/catalogue";

const finishColors: Record<string, string> = {
  Grey: "#3d3d3c",
  "Rose Gold": "#c7967d",
  "Graphite Matt (GM)": "#343633",
  "Satin Matt (SN)": "#b8b8b4",
  "Antique (PT)": "#8b6e55",
  "Full Gold (FG)": "#c8a454",
  "Matte Graphite (MGM)": "#2a2b29",
  Anthracite: "#3b3d3b",
};

type ProductDetailOptionsProps = {
  finishes: string[];
  variants?: ProductVariant[];
  selectedFinishIndex: number;
  onSelectFinish: (index: number) => void;
};

export function ProductDetailOptions({
  finishes,
  variants = [],
  selectedFinishIndex,
  onSelectFinish,
}: ProductDetailOptionsProps) {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const activeVariant = variants[selectedVariantIndex] ?? null;

  return (
    <div className="divide-y divide-ink/10">
      {finishes.length > 0 && (
        <fieldset className="px-5 py-5">
          <legend className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.08em] text-muted">
            Finish · {finishes[selectedFinishIndex] || finishes[0]}
          </legend>
          <div className="flex flex-wrap items-center gap-2">
            {finishes.map((finish, index) => {
              const selected = selectedFinishIndex === index;
              return (
                <button
                  key={finish}
                  type="button"
                  aria-label={`Select ${finish}`}
                  aria-pressed={selected}
                  onClick={() => onSelectFinish(index)}
                  title={finish}
                  className={`grid h-8 w-8 place-items-center border transition-colors ${selected ? "border-ink" : "border-transparent hover:border-ink/25"}`}
                >
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 border border-ink/15"
                    style={{ backgroundColor: finishColors[finish] || "#c7b398" }}
                  />
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {variants.length > 0 && (
        <fieldset className="px-5 py-5">
          <legend className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.08em] text-muted">
            Available Types &amp; Sizes
          </legend>
          <div className="flex flex-col gap-1.5">
            {variants.map((variant, index) => {
              const selected = selectedVariantIndex === index;
              return (
                <button
                  key={variant.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedVariantIndex(index)}
                  className={`flex items-center justify-between gap-2 border px-3 py-2 text-left text-[12px] transition-colors ${
                    selected
                      ? "border-ink bg-pure-white font-medium text-ink"
                      : "border-ink/15 bg-transparent text-ink/80 hover:border-ink/40"
                  }`}
                >
                  <span className="min-w-0 truncate">{variant.label}</span>
                  {typeof variant.price === "number" && (
                    <span className="shrink-0 text-[11px] font-semibold">
                      ₹{variant.price.toLocaleString("en-IN")}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {activeVariant && (
            <div className="mt-3 space-y-1 text-[11px] text-muted">
              {activeVariant.sku && (
                <p>
                  <span className="font-medium text-ink">Code:</span> {activeVariant.sku}
                </p>
              )}
              {activeVariant.brand && (
                <p>
                  <span className="font-medium text-ink">Brand:</span> {activeVariant.brand}
                </p>
              )}
              {activeVariant.dimensions && (
                <p>
                  <span className="font-medium text-ink">Size:</span> {activeVariant.dimensions}
                </p>
              )}
            </div>
          )}
        </fieldset>
      )}

      <Link
        href="#product-specifications"
        className="block px-5 py-4 text-[12px] font-medium transition-colors hover:text-wakefield-green"
      >
        View dimensions &amp; specifications
      </Link>
    </div>
  );
}
