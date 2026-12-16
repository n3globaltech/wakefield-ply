import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types/catalogue";
import { getCategoryBySlug } from "@/data/categories";
import { getBrandBySlug } from "@/data/brands";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryBySlug(product.categorySlug);
  const brand = product.brandSlug ? getBrandBySlug(product.brandSlug) : undefined;
  const primaryImage =
    product.images[0] ||
    category?.image ||
    "/images/categories/plywood/plywood-cover.jpg";
  const isSvg = primaryImage.endsWith(".svg");

  const quoteHref = `/request-a-quote?category=${encodeURIComponent(
    category?.name || ""
  )}&product=${encodeURIComponent(product.name)}&slug=${encodeURIComponent(
    product.slug
  )}${brand ? `&brand=${encodeURIComponent(brand.name)}` : ""}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-[3px] border border-border-stone bg-pure-white transition-colors duration-300 hover:border-wakefield-green">
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-soft-stone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wakefield-green"
      >
        <Image
          src={primaryImage}
          alt={product.imageAlt || product.name}
          fill
          unoptimized={isSvg}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-wakefield-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.11em] text-muted">
            {category && (
              <span className="text-wakefield-green">{category.name}</span>
            )}
            {brand && (
              <>
                <span aria-hidden="true">·</span>
                <span>{brand.name} (Pending Confirm)</span>
              </>
            )}
          </div>

          <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.015em] leading-[1.25] text-ink">
            <Link
              href={`/product/${product.slug}`}
              className="hover:text-wakefield-green transition-colors"
            >
              {product.name}
            </Link>
          </h3>

          {product.subcategory && (
            <p className="text-[12px] font-medium text-muted">
              {product.subcategory}
            </p>
          )}

          <p className="text-[14px] leading-[1.55] text-muted line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-stone/70 pt-4">
          <Link
            href={`/product/${product.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-ink transition-colors hover:text-wakefield-green"
          >
            <span>View Details</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>

          <Link
            href={quoteHref}
            className="inline-flex min-h-[44px] items-center rounded-[3px] border border-wakefield-green/35 bg-pale-sage/35 px-3.5 text-[13px] font-semibold text-wakefield-green transition-colors duration-200 hover:bg-wakefield-green hover:text-pure-white"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
}
