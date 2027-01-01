"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUp, ArrowUpRight, ChevronRight, Pause, Play, Search, X } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { Button } from "@/components/ui/Button";
import { categories, getCategoryBySlug } from "@/data/categories";
import { brands } from "@/data/brands";
import { getDemoProductPriceAmount } from "@/data/demo-product-presentation";
import type { CategorySlug, Product } from "@/types/catalogue";
import { SaveProductButton } from "./SaveProductButton";
import { CollectionControls, sortProducts, type ProductSort } from "./CollectionControls";
import styles from "./ProductsCatalogueExplorer.module.css";

const tiles: Record<CategorySlug, string> = {
  plywood: "/images/navigation/plywood-stack.webp",
  hardware: "/images/about/materials/hardware.webp",
  "wall-panels": "/images/categories/wall-panels/wall-panels-cover.jpg",
  "wpc-pvc": "/images/about/materials/wpc-pvc.webp",
  floorings: "/images/products/floorings/herringbone-engineered.webp",
  laminates: "/images/categories/laminates/laminates-cover.jpg",
  "kitchen-accessories": "/images/categories/kitchen-accessories/kitchen-accessories-cover.jpg",
  "door-fittings": "/images/products/dorset/flux-gravello-door.webp",
};

const published = categories.filter((item) => item.published);
const sectionOrder: CategorySlug[] = [
  "door-fittings", "plywood", "laminates", "wall-panels", "floorings", "wpc-pvc", "hardware", "kitchen-accessories",
];

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function matches(product: Product, terms: string[]) {
  if (!terms.length) return true;
  const fields = [
    product.name, product.sku, product.subcategory, product.shortDescription,
    product.categorySlug, product.brandSlug, ...(product.finishes ?? []),
    ...(product.variants?.map((variant) => variant.sku) ?? []),
  ].filter((value): value is string => Boolean(value)).map(normalize);
  return terms.every((term) => fields.some((field) => field.includes(term)));
}

const features = [
  { slug: "floorings", title: "Wood flooring", image: "/images/craftsmanship/sunlit-scandinavian-living-room.webp" },
  { slug: "wall-panels", title: "Wall panels", image: "/images/categories/wall-panels/wall-panels-showcase-mobile.webp" },
  { slug: "laminates", title: "Laminate finishes", image: "/images/categories/laminates/laminates-showcase-mobile.webp" },
  { slug: "plywood", title: "Plywood", image: "/images/craftsmanship/curved-veneer.webp" },
  { slug: "hardware", title: "Hardware", image: "/images/categories/hardware/hardware-showcase-desktop.webp" },
  { slug: "wpc-pvc", title: "WPC & PVC", image: "/images/categories/wpc-pvc/wpc-pvc-showcase-desktop.webp" },
  { slug: "door-fittings", title: "Door fittings", image: "/images/brands/dorset-door-hardware.webp" },
] as const;

function CatalogueHero() {
  return (
    <div className={styles.hero}>
      <div className={styles.heroMedia}>
        <Image src="/images/hero/products-walnut.webp" alt="" fill preload unoptimized />
      </div>
      <div className={styles.heroCopy}>
        <span className={styles.eyebrow}>Wakefield Ply · Products</span>
        <h1>Materials that shape<br />better spaces.</h1>
      </div>
    </div>
  );
}

function NavbarSearch({ query, onChange }: { query: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    if (query) onChange("");
    trigger.current?.focus();
  }

  return (
    <div className={styles.navSearch} data-open={open || Boolean(query)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && !query) setOpen(false);
      }}
      onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
      <button type="button" ref={trigger} aria-label="Search catalogue" aria-controls="catalogue-query"
        aria-expanded={open || Boolean(query)} onClick={() => {
          setOpen(true);
          input.current?.focus();
        }}>
        <Search size={18} />
      </button>
      <input id="catalogue-query" ref={input} type="search" value={query}
        tabIndex={open || query ? 0 : -1} aria-label="Search products, brands or codes"
        placeholder="Search products" onChange={(event) => onChange(event.target.value)} />
      {(open || query) && <button type="button" aria-label="Close search" onClick={close}><X size={17} /></button>}
    </div>
  );
}

function FeaturedCollections() {
  return (
    <nav className={styles.features} aria-label="Featured collections">
      <Link className={styles.banner} href="/products/kitchen-accessories">
        <Image src="/images/hero/kitchen-desktop.webp" alt="" fill sizes="(max-width: 1023px) 100vw, 50vw" />
        <span className={styles.eyebrow}>Kitchen accessories</span>
        <h2>Every inch<br />within reach.</h2>
        <span className={styles.pill}>Shop kitchen storage <ArrowUpRight size={17} /></span>
      </Link>
      {features.map(({ slug, title, image }) => (
        <Link key={slug} className={styles.feature} href={`/products/${slug}`}>
          <Image src={image} alt="" fill sizes="(max-width:1023px) 1px, 32vw" />
          <span>{title}</span><ArrowUpRight aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}

function BrandSpotlight() {
  const video = useRef<HTMLVideoElement>(null);
  const visible = useInView(video, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (!visible || paused) player.pause();
    else if (!reduced) void player.play().catch(() => { /* Keep the poster and manual play control. */ });
  }, [visible, paused, reduced]);

  return (
    <div className={styles.spotlight}>
      <video ref={video} muted loop playsInline preload="none" aria-hidden="true"
        poster="/images/brands/ozone-smart-lock.webp"
        src="https://files.ozone.in/Video/glass-30s-website.mp4"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => setFailed(true)} />
      <Link href="/brands/ozone">
        <span className={styles.eyebrow}>Partner spotlight · Ozone</span>
        <strong>Architectural glass<br />&amp; smart access</strong>
        <span className={styles.textLink}>Explore brand <ArrowUpRight size={17} /></span>
      </Link>
      {!failed && (
        <button type="button" aria-label={playing ? "Pause Ozone film" : "Play Ozone film"}
          onClick={() => {
            if (playing) {
              video.current?.pause();
              setPaused(true);
            } else {
              setPaused(false);
              void video.current?.play().catch(() => setFailed(true));
            }
          }}>
          {playing ? <Pause size={17} /> : <Play size={17} />}
        </button>
      )}
    </div>
  );
}

function ProductTiles({ items, columns, spotlight = false }: { items: Product[]; columns?: 3 | 5; spotlight?: boolean }) {
  return (
    <div className={styles.products} data-columns={columns} data-spotlight={spotlight || undefined}>
      {items.map((item) => {
        const category = getCategoryBySlug(item.categorySlug)?.name ?? item.categorySlug;
        const brand = brands.find((entry) => entry.slug === item.brandSlug)?.name;
        const image = item.images[0] || tiles[item.categorySlug];
        return (
          <article key={item.id} className={styles.product}>
            <Link href={`/product/${item.slug}`} prefetch={false}>
              <div className={styles.photo}>
                <Image src={image} alt="" fill sizes="(max-width: 920px) 46vw, 24vw"
                  className={image.includes("cutout") ? styles.cutout : undefined} />
              </div>
              <small>{item.subcategory || category}</small>
              <h3>{item.name}</h3>
            </Link>
            <SaveProductButton dark product={{
              id: item.id, name: item.name, slug: item.slug, image, category, brand,
              price: getDemoProductPriceAmount(item.id),
            }} />
            <Link className={styles.quote} prefetch={false}
              href={{ pathname: "/request-a-quote", query: { category, product: item.name, slug: item.slug, brand: brand ?? "" } }}
              aria-label={`Get a quote for ${item.name}`}>
              Get a quote <ArrowUpRight size={15} />
            </Link>
          </article>
        );
      })}
      {spotlight && <BrandSpotlight />}
    </div>
  );
}

function Inspiration() {
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  return (
    <div className={styles.pair}>
      <Link className={styles.story} href="/products/wall-panels">
        <Image src="/images/categories/wall-panels/wall-panels-showcase-desktop.webp" alt="" fill sizes="(max-width:650px) 100vw, 58vw" />
        <span className={styles.eyebrow}>Wall panels</span>
        <strong>Bring texture to a room <ArrowUpRight /></strong>
      </Link>
      <button type="button" className={styles.story} onClick={() => {
        dialog.current?.showModal();
        void film.current?.play().catch(() => { /* Native controls remain available. */ });
      }}>
        <Image src="/videos/landing/interior-materials.webp" alt="" fill sizes="(max-width:650px) 100vw, 36vw" />
        <span className={styles.eyebrow}><Play size={14} fill="currentColor" /> Watch film · 0:44</span>
        <strong>Inside Wakefield</strong>
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-label="Inside Wakefield" data-lenis-prevent
        onClose={() => film.current?.pause()}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <button type="button" aria-label="Close video" onClick={() => dialog.current?.close()}><X /></button>
        <video ref={film} controls playsInline preload="none" poster="/videos/landing/interior-materials.webp">
          <source src="/videos/landing/interior-materials.mp4" type="video/mp4" />
          <source src="/videos/landing/interior-materials.webm" type="video/webm" />
        </video>
      </dialog>
    </div>
  );
}

const floorFinishes = [
  {
    id: "flr-herringbone-engineered", label: "Natural oak", title: "Natural wooden flooring.",
    preview: "/images/products/floorings/room-herringbone.webp",
    detail: "A real European oak surface gives each plank its own grain. The herringbone pattern brings out those variations, while a layered engineered base adds stability.",
  },
  {
    id: "flr-oak-ac4-laminate", label: "Oak laminate", title: "Oak laminate flooring.",
    preview: "/images/products/floorings/room-laminate.webp",
    detail: "Long, straight planks give bedrooms a calm, open feel. The textured laminate recreates the grain of European oak with an AC4 surface for everyday wear.",
  },
  {
    id: "flr-spc-stone-core", label: "Limestone SPC", title: "Stone-look SPC flooring.",
    preview: "/images/products/floorings/room-limestone.webp",
    detail: "A cool limestone finish pairs well with warm wood cabinetry. The waterproof SPC core makes these grey planks a practical choice for kitchens and dining areas.",
  },
];

function FlooringSpotlight({ items }: { items: Product[] }) {
  const [selected, setSelected] = useState("flr-herringbone-engineered");
  const choices = floorFinishes.flatMap((finish) => {
    const product = items.find((item) => item.id === finish.id);
    return product?.images[0] ? [{ ...finish, product }] : [];
  });
  if (choices.length < 2) return null;
  const active = choices.find((choice) => choice.id === selected) ?? choices[0];

  return (
    <section className={styles.floorGuide} aria-labelledby="floor-guide">
      <div className={styles.room}>
        {choices.map(({ id, preview, label }) => (
          <Image key={id} src={preview} fill sizes="(max-width: 1024px) 100vw, 56vw"
            alt={active.id === id ? `Room preview with ${label} flooring` : ""}
            style={{ opacity: active.id === id ? 1 : 0 }} />
        ))}
      </div>
      <div className={styles.guideCopy}>
        <span className={styles.eyebrow}>Compare finishes</span>
        <h2 id="floor-guide">{active.title}</h2>
        <div className={styles.finishes} role="group" aria-label="Floor finish">
          {choices.map(({ product, id, label }) => (
            <button type="button" key={id} aria-pressed={active.id === id} onClick={() => setSelected(id)}>
              <Image src={product.images[0]} width={120} height={60} alt="" />
              {label}
            </button>
          ))}
        </div>
        <p aria-live="polite">{active.detail}</p>
        <div className="mt-6 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
          <Button href={`/product/${active.product.slug}`} variant="secondary" size="lg" withArrow
            className="bg-pure-white text-ink border-pure-white hover:bg-pale-sage">
            View product
          </Button>
          <Button href="/products/floorings" variant="outline-light" size="lg">
            Explore flooring
          </Button>
        </div>
      </div>
    </section>
  );
}

function Browse({ products }: { products: Product[] }) {
  return (
    <>
      <nav className={styles.categories} aria-label="Browse by category">
        {published.map(({ slug, name }) => (
          <Link href={`/products/${slug}`} key={slug}>
            <div className={styles.photo}>
              <Image src={tiles[slug]} alt="" fill sizes="(max-width:1023px) 24vw, 1px" />
            </div>
            {name}
          </Link>
        ))}
      </nav>
      <FeaturedCollections />
      {sectionOrder.map((slug) => {
        const category = published.find((item) => item.slug === slug);
        const items = products.filter((item) => item.categorySlug === slug);
        if (!category || !items.length) return null;
        if (slug === "floorings") {
          return <SectionReveal key={slug}><FlooringSpotlight items={items} /></SectionReveal>;
        }
        return (
          <Fragment key={slug}>
            <SectionReveal yOffset={22}>
              <section aria-labelledby={slug}>
                <div className={styles.heading}>
                  <h2 id={slug}><Link href={`/products/${slug}`}>{category.name}</Link></h2>
                  <Link className={styles.textLink} href={`/products/${slug}`} aria-label={`View all ${category.name}`}>
                    View all <ArrowUpRight size={16} />
                  </Link>
                </div>
                <ProductTiles items={items.slice(0, 4)} spotlight={slug === "door-fittings"} />
              </section>
            </SectionReveal>
            {slug === "laminates" && <SectionReveal><Inspiration /></SectionReveal>}
          </Fragment>
        );
      })}
    </>
  );
}

type Filters = { category: string; ranges: string[]; brand: string };
const noFilters: Filters = { category: "all", ranges: [], brand: "all" };

function filterProducts(items: Product[], { category, ranges, brand }: Filters) {
  return items.filter((item) =>
    (category === "all" || item.categorySlug === category) &&
    (!ranges.length || ranges.includes(item.subcategory ?? "")) &&
    (brand === "all" || item.brandSlug === brand)
  );
}

export function ProductsCatalogueExplorer({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const [searchSlot, setSearchSlot] = useState<HTMLElement | null>(null);
  const connectSearch = useCallback((node: HTMLDivElement | null) => {
    setSearchSlot(node ? document.getElementById("catalogue-search-slot") : null);
  }, []);
  const initial = published.find((item) => item.slug === params.get("category"));
  const [filters, setFilters] = useState<Filters>({ ...noFilters, category: initial?.slug ?? "all" });
  const [draft, setDraft] = useState(filters);
  const { category, ranges, brand } = filters;
  const [showAll, setShowAll] = useState(Boolean(initial));
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState<ProductSort>("default");
  const [columns, setColumns] = useState<3 | 5>(5);
  const terms = query.split(/\s+/).map(normalize).filter(Boolean);
  const activeFilters = Number(category !== "all") + ranges.length + Number(brand !== "all");
  const searching = showAll || terms.length > 0 || activeFilters > 0;
  const matchesQuery = products.filter((item) => matches(item, terms));
  const filtered = sortProducts(filterProducts(matchesQuery, filters), sort);
  const draftCategory = published.find((item) => item.slug === draft.category);
  const inCategory = filterProducts(matchesQuery, { ...noFilters, category: draft.category });
  const byBrand = filterProducts(matchesQuery, { ...noFilters, brand: draft.brand });
  const typeProducts = filterProducts(byBrand, { ...noFilters, category: draft.category });
  const types = [...new Set(typeProducts.flatMap((item) => item.subcategory ? [item.subcategory] : []))];
  const inRange = filterProducts(inCategory, { ...draft, brand: "all" });
  const availableBrands = brands.filter((entry) => inRange.some((item) => item.brandSlug === entry.slug));
  const count = filterProducts(inRange, draft).length;
  const suggestions = terms.length ? published.filter((item) =>
    terms.every((term) => normalize(item.name).includes(term))
  ) : [];

  function browse() {
    setFilters(noFilters);
    setQuery("");
    setShowAll(false);
    setSort("default");
    window.scrollTo(0, 0);
  }

  function showResults() {
    setShowAll(true);
    window.scrollTo(0, 0);
  }

  function search(value: string) {
    setQuery(value);
    if (window.scrollY > 0) window.scrollTo(0, 0);
  }

  const controls = {
    activeFilters, resultCount: count, sort, setSort, columns, setColumns,
    onOpenFilter: () => setDraft(filters),
    onApply: () => { setFilters(draft); showResults(); },
    clearFilters: () => setDraft(noFilters),
    filters: (
      <div className={styles.filterOptions}>
        {terms.length > 0 && <p>Within results for “{query}”</p>}
        {!matchesQuery.length ? <p>No matches. Close the filter and try another search.</p> : draftCategory ? (
          <>
            <button type="button" className={styles.changeCategory} onClick={() => setDraft({ ...noFilters, brand: draft.brand })}>
              <Image src={tiles[draftCategory.slug]} width={48} height={48} alt="" />
              <strong>{draftCategory.name}</strong><span>Change</span>
            </button>
            {types.length > 0 && (
              <fieldset>
                <legend>Product type</legend>
                {types.map((type) => (
                  <label key={type}>
                    <input type="checkbox" checked={draft.ranges.includes(type)}
                      onChange={(event) => {
                        const ranges = event.target.checked ? [...draft.ranges, type] : draft.ranges.filter((value) => value !== type);
                        setDraft({ ...draft, ranges });
                      }} />
                    {type}<span>{typeProducts.filter((item) => item.subcategory === type).length}</span>
                  </label>
                ))}
              </fieldset>
            )}
          </>
        ) : (
          <fieldset>
            <legend>Choose a category</legend>
            {published.map((item) => {
              const total = byBrand.filter((product) => product.categorySlug === item.slug).length;
              return total > 0 && (
                <button type="button" key={item.slug} onClick={() => {
                  setDraft({ ...draft, category: item.slug, ranges: [] });
                }}>
                  <Image src={tiles[item.slug]} width={40} height={40} alt="" />
                  {item.name}<span>{total}</span><ChevronRight size={16} />
                </button>
              );
            })}
          </fieldset>
        )}
        {availableBrands.length > 0 && (
          <label className={styles.brandSelect}>Brand
            <select value={draft.brand} onChange={(event) => {
              const brand = event.target.value;
              const matching = filterProducts(inCategory, { ...noFilters, brand });
              setDraft({ ...draft, brand, ranges: draft.ranges.filter((type) => matching.some((item) => item.subcategory === type)) });
            }}>
              <option value="all">All brands</option>
              {availableBrands.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
          </label>
        )}
        <p role="status">{count} matching product{count === 1 ? "" : "s"}</p>
      </div>
    ),
  };

  return (
    <div ref={connectSearch} className={styles.catalogue} data-results={searching}>
      {searchSlot && createPortal(<NavbarSearch query={query} onChange={search} />, searchSlot)}
      <CatalogueHero />
      <div className={styles.searchBar}>
        <div className={styles.search} role="search">
          <Search size={19} aria-hidden="true" />
          <input type="search" aria-label="Search products, brands or codes" placeholder="Search products or brands"
            value={query} onChange={(event) => search(event.target.value)} />
        </div>
        <CollectionControls {...controls} filterOnly />
      </div>
      <div className={styles.title}>
        {searching
          ? <h1 aria-live="polite">{filtered.length} product{filtered.length === 1 ? "" : "s"}</h1>
          : <h2>Shop by category</h2>}
        <button type="button" className={styles.textLink} onClick={searching ? browse : showResults}>
          {searching ? "Categories" : "All products"}
        </button>
      </div>
      {searching ? (
        <>
          <div className={styles.controls}>
            <CollectionControls {...controls} />
          </div>
          {activeFilters > 0 && (
            <div className={styles.applied}>
              {category !== "all" && <button type="button" onClick={() => setFilters({ ...filters, category: "all", ranges: [] })}>
                {published.find((item) => item.slug === category)?.name} <X size={15} />
              </button>}
              {ranges.map((type) => <button type="button" key={type} onClick={() => setFilters({ ...filters, ranges: ranges.filter((value) => value !== type) })}>
                {type} <X size={15} />
              </button>)}
              {brand !== "all" && <button type="button" onClick={() => setFilters({ ...filters, brand: "all" })}>
                {brands.find((item) => item.slug === brand)?.name} <X size={15} />
              </button>}
              <button type="button" className={styles.textLink} onClick={() => setFilters(noFilters)}>Clear all</button>
            </div>
          )}
          {suggestions.map((item) => (
            <Link className={styles.suggestion} key={item.slug} href={`/products/${item.slug}`}>
              Explore {item.name} <ArrowUpRight size={16} />
            </Link>
          ))}
          {filtered.length ? <ProductTiles items={filtered} columns={columns} /> : (
            <div className={styles.empty}>
              <p>Try a different material, brand or product code.</p>
              <button type="button" className={styles.textLink} onClick={browse}>Clear search and filters</button>
            </div>
          )}
        </>
      ) : <Browse products={products} />}
      <button className={styles.back} type="button" onClick={() => window.scrollTo(0, 0)}>Back to top <ArrowUp size={16} /></button>
    </div>
  );
}
