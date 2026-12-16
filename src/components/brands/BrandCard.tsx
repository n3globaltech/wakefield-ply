import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Brand } from "@/types/catalogue";

type BrandCardProps = {
  brand: Brand;
};

export function BrandCard({ brand }: BrandCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-[4px] border border-border-stone bg-pure-white p-6 sm:p-8 transition-colors duration-200 hover:border-wakefield-green">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {brand.logo ? (
            <div className="inline-flex h-12 items-center">
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={160}
                height={44}
                unoptimized
                className="h-11 w-auto object-contain"
              />
            </div>
          ) : (
            <span className="text-[22px] font-semibold tracking-tight text-ink">
              {brand.name}
            </span>
          )}

          {brand.verificationStatus === "supplied-pending-confirmation" && (
            <span className="rounded-[2px] border border-border-stone bg-warm-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
              Confirmation Pending
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="text-[22px] font-semibold text-ink">{brand.name}</h3>
          <p className="text-[15px] leading-[1.6] text-muted">
            {brand.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {brand.categoryLabels.map((label) => (
            <span
              key={label}
              className="rounded-[2px] bg-pale-sage/55 px-2.5 py-1 text-[12px] font-medium text-deep-forest"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-border-stone/70 pt-5">
        <Link
          href={`/brands/${brand.slug}`}
          className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-wakefield-green transition-colors hover:text-deep-forest"
        >
          <span>Explore {brand.name} Products</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
