"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import type { Product } from "@/types/catalogue";
import { ProductCard } from "./ProductCard";
import {
  CollectionControls,
  SubcategoryFilter,
  sortProducts,
  type ProductSort,
} from "./CollectionControls";

const heroSlides = [
  {
    src: "/images/categories/plywood/plywood-showcase-desktop.webp",
    alt: "Wakefield calibrated plywood and architectural veneer showcase",
    label: "Plywood",
  },
  {
    src: "/images/categories/hardware/hardware-showcase-desktop.webp",
    alt: "Architectural furniture hardware and fittings",
    label: "Hardware",
  },
  {
    src: "/images/categories/wall-panels/wall-panels-showcase-desktop.webp",
    alt: "Fluted and architectural decorative wall panels",
    label: "Wall Panels",
  },
  {
    src: "/images/categories/wpc-pvc/wpc-pvc-showcase-desktop.webp",
    alt: "Moisture-resistant WPC and PVC architectural boards",
    label: "WPC & PVC",
  },
  {
    src: "/images/categories/floorings/floorings-showcase-desktop.webp",
    alt: "Engineered timber and herringbone floorings",
    label: "Floorings",
  },
  {
    src: "/images/categories/laminates/laminates-showcase-desktop.webp",
    alt: "High-pressure architectural laminates and finishes",
    label: "Laminates",
  },
  {
    src: "/images/categories/kitchen-accessories/kitchen-showcase-desktop.webp",
    alt: "Modular kitchen systems and precision accessories",
    label: "Kitchen Accessories",
  },
  {
    src: "/images/categories/door-fittings/door-fittings-showcase-desktop.webp",
    alt: "Architectural door handles, locks, and fittings",
    label: "Door Fittings",
  },
];

export function ProductsCatalogueExplorer({ products }: { products: Product[] }) {
  const reduceMotion = useReducedMotion();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const [category, setCategory] = useState(
    categories.some((item) => item.slug === initialCategory) ? initialCategory! : "all"
  );
  const [ranges, setRanges] = useState<string[]>([]);
  const [brand, setBrand] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<ProductSort>("default");
  const [columns, setColumns] = useState<3 | 5>(5);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const categoryProducts = useMemo(
    () =>
      products.filter(
        (product) => category === "all" || product.categorySlug === category
      ),
    [products, category]
  );

  const subcategories = useMemo(
    () =>
      Array.from(
        new Set(
          categoryProducts
            .map((product) => product.subcategory)
            .filter((item): item is string => Boolean(item))
        )
      ),
    [categoryProducts]
  );

  const availableBrands = useMemo(() => {
    const used = new Set(categoryProducts.map((product) => product.brandSlug));
    return brands.filter((item) => used.has(item.slug));
  }, [categoryProducts]);

  const filtered = sortProducts(
    categoryProducts.filter((product) => {
      const search = query.trim().toLowerCase();
      return (
        (!ranges.length || ranges.includes(product.subcategory ?? "")) &&
        (brand === "all" || product.brandSlug === brand) &&
        (!search ||
          [product.name, product.sku, product.subcategory, product.shortDescription].some(
            (value) => value?.toLowerCase().includes(search)
          ))
      );
    }),
    sort
  );

  const changeCategory = (value: string) => {
    setCategory(value);
    setRanges([]);
    setBrand("all");
  };

  const clearFilters = () => {
    changeCategory("all");
    setQuery("");
  };

  const activeSlide = heroSlides[slideIndex] ?? heroSlides[0];

  return (
    <div>
      {/* Full-Screen Moving Multi-Image Landing Hero */}
      <section
        aria-label="Products Showcase"
        className="relative flex h-[100svh] min-h-[580px] items-end overflow-hidden bg-[#111512] text-pure-white"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.src}
            initial={
              reduceMotion
                ? false
                : { clipPath: "inset(0% 0% 0% 100%)" }
            }
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduceMotion ? undefined : { opacity: 0.99 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 will-change-[clip-path]"
          >
            <Image
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
        />

        <div className="relative z-10 flex w-full flex-col justify-between gap-6 px-5 pb-10 sm:flex-row sm:items-end sm:px-8 sm:pb-12 lg:px-10">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
              {activeSlide.label}
            </p>
            <h1 className="mt-2 text-[clamp(38px,5.6vw,84px)] font-semibold leading-[0.94] tracking-[-0.045em] text-pure-white">
              Interior Materials
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show ${slide.label}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-1 cursor-pointer rounded-full transition-all duration-500 ${
                  idx === slideIndex
                    ? "w-10 bg-pure-white"
                    : "w-4 bg-white/35 hover:bg-white/65"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Filter / Sort / View Controls */}
      <header className="flex items-center justify-end px-5 pb-6 pt-10 sm:px-7 sm:pt-12 lg:px-8">
        <CollectionControls
          activeFilters={
            (category === "all" ? 0 : 1) +
            ranges.length +
            (brand === "all" ? 0 : 1) +
            (query ? 1 : 0)
          }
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
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Product name or keyword"
                  className="block min-h-11 w-full border border-ink/25 bg-transparent px-3 text-sm font-normal normal-case"
                />
              </label>
              <label className="block space-y-3 text-[13px] font-semibold uppercase">
                <span>Category</span>
                <select
                  value={category}
                  onChange={(event) => changeCategory(event.target.value)}
                  className="block min-h-11 w-full border border-ink/25 bg-transparent px-3 text-sm font-normal normal-case"
                >
                  <option value="all">All categories</option>
                  {categories.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <SubcategoryFilter
                options={subcategories}
                selected={ranges}
                onChange={setRanges}
              />
              {availableBrands.length > 0 && (
                <label className="block space-y-3 text-[13px] font-semibold uppercase">
                  <span>Brand</span>
                  <select
                    value={brand}
                    onChange={(event) => setBrand(event.target.value)}
                    className="block min-h-11 w-full border border-ink/25 bg-transparent px-3 text-sm font-normal normal-case"
                  >
                    <option value="all">All brands</option>
                    {availableBrands.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          }
        />
      </header>

      {/* Single Visual Category Selector Strip */}
      <div
        aria-label="Browse by category"
        className="px-5 pb-8 sm:px-7 lg:px-8"
      >
        <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-8 lg:overflow-visible">
          {categories.map((item) => {
            const catImg =
              item.slug === "floorings"
                ? "/images/about/materials/flooring.webp"
                : item.slug === "hardware"
                  ? "/images/about/materials/hardware.webp"
                  : item.slug === "door-fittings"
                    ? "/images/about/materials/door-fittings.webp"
                    : item.slug === "wpc-pvc"
                      ? "/images/about/materials/wpc-pvc.webp"
                      : item.image;
            return (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group flex w-[120px] shrink-0 flex-col text-left lg:w-auto"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-soft-stone ring-1 ring-ink/10 transition-all group-hover:ring-wakefield-green">
                  <Image
                    src={catImg}
                    alt={item.imageAlt}
                    fill
                    unoptimized={catImg.endsWith(".svg")}
                    sizes="(min-width: 1024px) 12vw, 120px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="mt-2 block truncate text-[12px] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-wakefield-green">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {filtered.length ? (
        <div
          className={`grid gap-2 ${
            columns === 3
              ? "grid-cols-2 lg:grid-cols-3"
              : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
          }`}
        >
          {filtered.map((product, idx) => (
            <Fragment key={product.id}>
              <ProductCard product={product} />
              {idx === 2 && (
                <Link
                  href="/brands/ozone"
                  aria-label="Explore Ozone architectural glass and hardware"
                  className="group relative col-span-2 flex min-h-[260px] h-full flex-col justify-between overflow-hidden bg-[#111512] p-5 text-pure-white sm:p-6"
                >
                  <video
                    src="https://files.ozone.in/Video/glass-30s-website.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30"
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                      Partner Spotlight · Ozone
                    </span>
                    <span className="border border-white/30 bg-black/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur-sm transition-colors group-hover:border-white group-hover:bg-white group-hover:text-ink">
                      Explore Brand
                    </span>
                  </div>
                  <div className="relative z-10 max-w-sm">
                    <h2 className="text-[clamp(20px,2vw,28px)] font-medium leading-[1.12] tracking-[-0.03em]">
                      Architectural Glass &amp; Smart Access Hardware
                    </h2>
                  </div>
                </Link>
              )}
            </Fragment>
          ))}
        </div>
      ) : (
        <p className="px-5 py-12 text-sm text-muted sm:px-7">
          No products match your selection.
        </p>
      )}
    </div>
  );
}
