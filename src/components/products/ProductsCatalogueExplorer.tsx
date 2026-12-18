"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import type { CategorySlug, Product } from "@/types/catalogue";
import { ProductGrid } from "./ProductGrid";
import { Button } from "@/components/ui/Button";

type ProductsCatalogueExplorerProps = {
  products: Product[];
};

export function ProductsCatalogueExplorer({
  products,
}: ProductsCatalogueExplorerProps) {
  const searchParams = useSearchParams();
  const initialCatParam = searchParams.get("category") as CategorySlug | null;
  const isValidInitialCat =
    initialCatParam && categories.some((c) => c.slug === initialCatParam);

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(
    isValidInitialCat ? initialCatParam : "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const activeCategoryObj = useMemo(
    () =>
      selectedCategory === "all"
        ? undefined
        : categories.find((c) => c.slug === selectedCategory),
    [selectedCategory]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      if (
        selectedCategory !== "all" &&
        product.categorySlug !== selectedCategory
      ) {
        return false;
      }

      if (!query) return true;

      const brand = product.brandSlug
        ? brands.find((b) => b.slug === product.brandSlug)?.name.toLowerCase() ||
          ""
        : "";
      const categoryName =
        categories
          .find((c) => c.slug === product.categorySlug)
          ?.name.toLowerCase() || "";

      return (
        product.name.toLowerCase().includes(query) ||
        (product.sku && product.sku.toLowerCase().includes(query)) ||
        (product.subcategory &&
          product.subcategory.toLowerCase().includes(query)) ||
        product.shortDescription.toLowerCase().includes(query) ||
        (product.description &&
          product.description.toLowerCase().includes(query)) ||
        brand.includes(query) ||
        categoryName.includes(query)
      );
    });
  }, [products, selectedCategory, searchQuery]);

  const categoryHasNoSkusYet =
    activeCategoryObj &&
    products.filter((p) => p.categorySlug === activeCategoryObj.slug).length ===
      0;

  return (
    <div className="space-y-8">
      {/* Search & Category Filter Bar */}
      <div className="space-y-5 rounded-[4px] border border-border-stone bg-pure-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-xl">
            <label htmlFor="catalogue-search" className="sr-only">
              Search products by name, category, SKU or description
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="catalogue-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search product lines, subcategories, or keywords..."
              className="h-12 w-full rounded-[4px] border border-border-stone bg-warm-white/60 pl-10 pr-10 text-[15px] text-ink placeholder:text-muted/80 focus:border-wakefield-green focus:bg-pure-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-[13px] font-medium text-muted">
            Showing{" "}
            <span className="font-semibold text-ink">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "product line" : "product lines"}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`min-h-[40px] rounded-[3px] border px-3.5 text-[13px] font-semibold transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "border-wakefield-green bg-wakefield-green text-pure-white"
                : "border-border-stone bg-warm-white text-ink hover:border-wakefield-green"
            }`}
          >
            All Products
          </button>

          {categories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`min-h-[40px] rounded-[3px] border px-3.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-wakefield-green bg-wakefield-green text-pure-white"
                    : "border-border-stone bg-warm-white text-ink hover:border-wakefield-green"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results or Honest Category Data-Gap State */}
      {categoryHasNoSkusYet && !searchQuery ? (
        <div className="rounded-[4px] border border-border-stone bg-pure-white p-8 sm:p-10 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-wakefield-green">
            {activeCategoryObj.name}
          </p>
          <h3 className="text-[24px] font-semibold text-ink">
            {activeCategoryObj.name} Catalogue Details Pending Confirmation
          </h3>
          <p className="max-w-2xl text-[15px] leading-[1.65] text-muted">
            {activeCategoryObj.longDescription || activeCategoryObj.description}
          </p>
          {activeCategoryObj.dataGapNote && (
            <p className="max-w-2xl text-[14px] leading-[1.6] text-muted">
              {activeCategoryObj.dataGapNote}
            </p>
          )}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              href={`/products/${activeCategoryObj.slug}`}
              variant="outline"
              withArrow
            >
              View {activeCategoryObj.name} Overview
            </Button>
            <Button
              href={`/request-a-quote?category=${encodeURIComponent(
                activeCategoryObj.name
              )}`}
              variant="primary"
            >
              {activeCategoryObj.ctaLabel} / Request Quote
            </Button>
          </div>
        </div>
      ) : (
        <ProductGrid
          products={filteredProducts}
          columns={3}
          fullWidth
          emptyMessage="No product lines matched your search or selected category. Try another keyword or request a quote directly for specific showroom requirements."
        />
      )}
    </div>
  );
}
