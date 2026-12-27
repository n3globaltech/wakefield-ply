"use client";

import { useMemo, useState, type ReactNode } from "react";
import type { Brand, Product } from "@/types/catalogue";
import { ProductCard } from "./ProductCard";
import { CollectionHeader } from "./CollectionHeader";
import { CollectionControls, SubcategoryFilter, sortProducts, type ProductSort } from "./CollectionControls";

type CategoryProductBrowserProps = {
  title: string;
  products: Product[];
  subcategories: string[];
  brandsInCategory: Brand[];
  heroShowcase?: ReactNode;
};

export function CategoryProductBrowser({
  title, products, subcategories, brandsInCategory, heroShowcase,
}: CategoryProductBrowserProps) {
  const [ranges, setRanges] = useState<string[]>([]);
  const [brand, setBrand] = useState("all");
  const [sort, setSort] = useState<ProductSort>("default");
  const [columns, setColumns] = useState<3 | 5>(3);

  const availableRanges = useMemo(() => {
    const used = new Set(products.map((product) => product.subcategory));
    return subcategories.filter((item) => used.has(item));
  }, [products, subcategories]);

  const filtered = sortProducts(products.filter((product) =>
    (!ranges.length || ranges.includes(product.subcategory ?? "")) &&
    (brand === "all" || product.brandSlug === brand)
  ), sort);

  const clearFilters = () => { setRanges([]); setBrand("all"); };

  const controlsNode = (
    <CollectionControls
      activeFilters={ranges.length + (brand === "all" ? 0 : 1)}
      resultCount={filtered.length}
      clearFilters={clearFilters}
      sort={sort}
      setSort={setSort}
      columns={columns}
      setColumns={setColumns}
      filters={
        <div className="space-y-8">
          <SubcategoryFilter options={availableRanges} selected={ranges} onChange={setRanges} />
          {brandsInCategory.length > 0 && (
            <label className="block space-y-3 text-[13px] font-semibold uppercase">
              <span>Brand</span>
              <select value={brand} onChange={(event) => setBrand(event.target.value)} className="block min-h-11 w-full border border-ink/25 bg-transparent px-3 text-sm font-normal normal-case">
                <option value="all">All brands</option>
                {brandsInCategory.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
              </select>
            </label>
          )}
        </div>
      }
    />
  );

  return (
    <div>
      {heroShowcase}
      {heroShowcase ? (
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 px-5 py-8 sm:px-7 sm:py-10 lg:px-8">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={`${title} subcategories`}>
            <button
              type="button"
              onClick={() => setRanges([])}
              aria-pressed={ranges.length === 0}
              className={`min-h-9 rounded-full border px-4 py-1.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors ${
                ranges.length === 0
                  ? "border-ink bg-ink text-pure-white"
                  : "border-ink/20 bg-transparent text-ink hover:border-ink/50"
              }`}
            >
              All
            </button>
            {availableRanges.map((sub) => {
              const isSelected = ranges.includes(sub);
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() =>
                    setRanges((prev) =>
                      prev.includes(sub) ? prev.filter((item) => item !== sub) : [sub]
                    )
                  }
                  aria-pressed={isSelected}
                  className={`min-h-9 rounded-full border px-4 py-1.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors ${
                    isSelected
                      ? "border-ink bg-ink text-pure-white"
                      : "border-ink/20 bg-transparent text-ink hover:border-ink/50"
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
          <div>{controlsNode}</div>
        </div>
      ) : (
        <CollectionHeader title={title} controls={controlsNode} />
      )}
      {filtered.length ? (
        <div className={`grid gap-2 ${columns === 3 ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"}`}>
          {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p className="px-5 py-12 text-sm text-muted sm:px-7">No products match these filters.</p>
      )}
    </div>
  );
}
