"use client";

import { useMemo, useState } from "react";
import type { Brand, Product } from "@/types/catalogue";
import { ProductGrid } from "./ProductGrid";

type CategoryProductBrowserProps = {
  products: Product[];
  subcategories: string[];
  brandsInCategory: Brand[];
};

export function CategoryProductBrowser({
  products,
  subcategories,
  brandsInCategory,
}: CategoryProductBrowserProps) {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("all");
  const [selectedBrandSlug, setSelectedBrandSlug] = useState<string>("all");

  // Only show subcategories that actually have products, or all if filtering
  const availableSubcategories = useMemo(() => {
    const used = new Set(
      products.map((p) => p.subcategory).filter((s): s is string => Boolean(s))
    );
    return subcategories.filter((s) => used.has(s));
  }, [products, subcategories]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (
        selectedSubcategory !== "all" &&
        p.subcategory !== selectedSubcategory
      ) {
        return false;
      }
      if (selectedBrandSlug !== "all" && p.brandSlug !== selectedBrandSlug) {
        return false;
      }
      return true;
    });
  }, [products, selectedSubcategory, selectedBrandSlug]);

  return (
    <div className="space-y-8">
      {(availableSubcategories.length > 1 || brandsInCategory.length > 0) && (
        <div className="flex flex-col gap-4 rounded-[4px] border border-border-stone bg-pure-white p-5 sm:flex-row sm:items-center sm:justify-between">
          {availableSubcategories.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">
                Range:
              </span>
              <button
                type="button"
                onClick={() => setSelectedSubcategory("all")}
                className={`min-h-[38px] rounded-[3px] border px-3 text-[13px] font-semibold transition-colors cursor-pointer ${
                  selectedSubcategory === "all"
                    ? "border-wakefield-green bg-wakefield-green text-pure-white"
                    : "border-border-stone bg-warm-white text-ink hover:border-wakefield-green"
                }`}
              >
                All ({products.length})
              </button>
              {availableSubcategories.map((sub) => {
                const active = selectedSubcategory === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubcategory(sub)}
                    className={`min-h-[38px] rounded-[3px] border px-3 text-[13px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? "border-wakefield-green bg-wakefield-green text-pure-white"
                        : "border-border-stone bg-warm-white text-ink hover:border-wakefield-green"
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          )}

          {brandsInCategory.length > 0 && (
            <div className="flex items-center gap-2 shrink-0">
              <label
                htmlFor="brand-filter"
                className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted"
              >
                Brand:
              </label>
              <select
                id="brand-filter"
                value={selectedBrandSlug}
                onChange={(e) => setSelectedBrandSlug(e.target.value)}
                className="h-10 rounded-[3px] border border-border-stone bg-warm-white px-3 text-[13px] font-semibold text-ink focus:border-wakefield-green focus:outline-none"
              >
                <option value="all">All Brands</option>
                {brandsInCategory.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name} (Pending Confirm)
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}

      <ProductGrid
        products={filtered}
        columns={3}
        fullWidth
        emptyMessage="No product lines match the selected filter."
      />
    </div>
  );
}
