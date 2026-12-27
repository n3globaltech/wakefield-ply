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

  return (
    <div>
      {heroShowcase}
      <CollectionHeader
        title={heroShowcase ? `${title} Range` : title}
        as={heroShowcase ? "h2" : "h1"}
        controls={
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
        }
      />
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
