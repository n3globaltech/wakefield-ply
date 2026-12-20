import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/catalogue";
import { getCategoryBySlug } from "@/data/categories";
import { getBrandBySlug } from "@/data/brands";
import { getDemoProductPrice, getDemoProductPriceAmount } from "@/data/demo-product-presentation";
import { SaveProductButton } from "./SaveProductButton";

const demoHoverImages: Record<Product["categorySlug"], string> = {
  plywood: "/images/hero/interior-hero.jpg",
  hardware: "/images/categories/kitchen-accessories/kitchen-accessories-cover.jpg",
  "wall-panels": "/images/hero/interior-hero.jpg",
  "wpc-pvc": "/images/categories/door-fittings/door-fittings-cover.svg",
  floorings: "/images/hero/interior-hero.jpg",
  laminates: "/images/hero/interior-hero.jpg",
  "kitchen-accessories": "/images/categories/hardware/hardware-cover.jpg",
  "door-fittings": "/images/categories/hardware/hardware-cover.jpg",
};

const demoSwatches = ["#c7b398", "#8b6e55", "#d9d0bf", "#343633"];

type ProductCardProps = {
  product: Product;
  collection?: boolean;
};

export function ProductCard({ product, collection = false }: ProductCardProps) {
  const category = getCategoryBySlug(product.categorySlug);
  const brand = product.brandSlug ? getBrandBySlug(product.brandSlug) : undefined;
  const primaryImage =
    product.images[0] ||
    category?.image ||
    "/images/categories/plywood/plywood-cover.jpg";
  const hoverImage = product.images[1] || demoHoverImages[product.categorySlug];
  const isPrimarySvg = primaryImage.endsWith(".svg");
  const isHoverSvg = hoverImage.endsWith(".svg");

  return (
    <article className={`group flex h-full flex-col ${collection ? "bg-[#f5f1ea]" : "bg-[#f3f0e9]"}`}>
      <div className={`relative aspect-[4/5] w-full overflow-hidden ${collection ? "bg-[#edeae4]" : "bg-[#f3f0e9]"}`}>
        <Link
          href={`/product/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-wakefield-green"
        >
          <Image
            src={primaryImage}
            alt={product.imageAlt || product.name}
            fill
            unoptimized={isPrimarySvg}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.025] group-focus-within:scale-[1.025]"
          />
          {!collection && <Image
            src={hoverImage}
            alt=""
            fill
            aria-hidden="true"
            unoptimized={isHoverSvg}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-within:opacity-100"
          />}
        </Link>
        <SaveProductButton
          product={{
            id: product.id,
            slug: product.slug,
            name: product.name,
            category: category?.name || product.categorySlug,
            brand: brand?.name,
            image: primaryImage,
            price: getDemoProductPriceAmount(product.id),
          }}
          dark={collection}
        />
      </div>

      <div className="flex flex-1 flex-col px-3 pb-4 pt-3 sm:px-4 sm:pb-5">
        <h3 className="text-[16px] font-medium leading-[1.3] tracking-[-0.02em] text-ink sm:text-[17px]">
          <Link
            href={`/product/${product.slug}`}
            className="transition-colors hover:text-wakefield-green focus-visible:text-wakefield-green"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10px] font-medium uppercase tracking-[0.08em] text-muted sm:text-[11px]">
          <span>{(product.subcategory || category?.name || "Product range").toUpperCase()}</span>
        </div>
        {!collection && <><div className="mt-1 flex items-center justify-between gap-4 text-[10px] font-medium uppercase tracking-[0.08em] text-muted sm:text-[11px]">
          <span>{brand?.name || "Wakefield"}</span>
          <span className="normal-case tracking-normal" aria-label="Sample price">
            {getDemoProductPrice(product.id)}
          </span>
        </div></>}
        {!collection && <div
          className="mt-2 flex translate-y-1 items-center gap-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
          aria-label="Sample finish swatches"
        >
          {demoSwatches.map((color) => (
            <span
              key={color}
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-[1px] border border-ink/15"
              style={{ backgroundColor: color }}
            />
          ))}
          <span className="ml-1 text-[10px] font-medium text-muted">+6</span>
        </div>}
      </div>
    </article>
  );
}
