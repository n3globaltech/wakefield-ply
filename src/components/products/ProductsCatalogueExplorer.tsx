"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import type { Product } from "@/types/catalogue";
import { ProductCard } from "./ProductCard";
import { CollectionHeader } from "./CollectionHeader";
import { CollectionControls, SubcategoryFilter, sortProducts, type ProductSort } from "./CollectionControls";

export function ProductsCatalogueExplorer({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const [category, setCategory] = useState(
    categories.some((item) => item.slug === initialCategory) ? initialCategory! : "all"
  );
  const [ranges, setRanges] = useState<string[]>([]);
  const [brand, setBrand] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<ProductSort>("default");
  const [columns, setColumns] = useState<3 | 5>(3);

  const categoryProducts = useMemo(() => products.filter((product) =>
    category === "all" || product.categorySlug === category
  ), [products, category]);

  const subcategories = useMemo(() => Array.from(new Set(
    categoryProducts.map((product) => product.subcategory).filter((item): item is string => Boolean(item))
  )), [categoryProducts]);

  const availableBrands = useMemo(() => {
    const used = new Set(categoryProducts.map((product) => product.brandSlug));
    return brands.filter((item) => used.has(item.slug));
  }, [categoryProducts]);

  const filtered = sortProducts(categoryProducts.filter((product) => {
    const search = query.trim().toLowerCase();
    return (!ranges.length || ranges.includes(product.subcategory ?? "")) &&
      (brand === "all" || product.brandSlug === brand) &&
      (!search || [product.name, product.sku, product.subcategory, product.shortDescription]
        .some((value) => value?.toLowerCase().includes(search)));
  }), sort);

  const changeCategory = (value: string) => {
    setCategory(value);
    setRanges([]);
    setBrand("all");
  };

  const clearFilters = () => {
    changeCategory("all");
    setQuery("");
  };

  return (
    <div>
      <CollectionHeader
        title="Products"
        controls={
        <CollectionControls
          activeFilters={(category === "all" ? 0 : 1) + ranges.length + (brand === "all" ? 0 : 1) + (query ? 1 : 0)}
          resultCount={filtered.length}
          clearFilters={clearFilters}
          sort={sort}
          setSort={setSort}
          columns={columns}
          setColumns={setColumns}
          filters={
            <div className="space-y-8">
              <label className="block space-y-3 text-[13px] font-semibold uppercase">
                <span>Search</span>
                <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Product name or keyword" className="block min-h-11 w-full border border-ink/25 bg-transparent px-3 text-sm font-normal normal-case" />
              </label>
              <label className="block space-y-3 text-[13px] font-semibold uppercase">
                <span>Category</span>
                <select value={category} onChange={(event) => changeCategory(event.target.value)} className="block min-h-11 w-full border border-ink/25 bg-transparent px-3 text-sm font-normal normal-case">
                  <option value="all">All categories</option>
                  {categories.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
                </select>
              </label>
              <SubcategoryFilter options={subcategories} selected={ranges} onChange={setRanges} />
              {availableBrands.length > 0 && (
                <label className="block space-y-3 text-[13px] font-semibold uppercase">
                  <span>Brand</span>
                  <select value={brand} onChange={(event) => setBrand(event.target.value)} className="block min-h-11 w-full border border-ink/25 bg-transparent px-3 text-sm font-normal normal-case">
                    <option value="all">All brands</option>
                    {availableBrands.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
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
        <p className="px-5 py-12 text-sm text-muted sm:px-7">No products match your selection.</p>
      )}
    </div>
  );
}
