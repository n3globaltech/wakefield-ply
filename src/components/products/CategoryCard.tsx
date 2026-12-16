import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/types/catalogue";
import { ImageReveal } from "@/components/motion/ImageReveal";

type CategoryCardProps = {
  category: Category;
  index?: number;
  editorial?: boolean;
};

export function CategoryCard({
  category,
  index,
  editorial = false,
}: CategoryCardProps) {
  const isSvg = category.image.endsWith(".svg");

  if (editorial) {
    return (
      <Link
        href={`/products/${category.slug}`}
        className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wakefield-green"
      >
        <div className="relative aspect-[16/11] w-full overflow-hidden bg-soft-stone">
          <ImageReveal
            delay={typeof index === "number" ? (index % 2) * 0.12 : 0}
            className="h-full w-full"
          >
            <div className="relative h-full w-full">
              <Image
                src={category.image}
                alt={category.imageAlt}
                fill
                unoptimized={isSvg}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06]"
              />
            </div>
          </ImageReveal>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15"
          />

          {typeof index === "number" && (
            <span
              aria-hidden="true"
              className="absolute left-4 top-4 bg-pure-white/92 px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-ink backdrop-blur-xs"
            >
              0{index + 1}
            </span>
          )}

          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[3px] origin-left scale-x-0 bg-wakefield-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />
        </div>

        <div className="mt-4 flex items-start justify-between gap-4 border-b border-border-stone pb-5">
          <div className="space-y-1.5">
            <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-wakefield-green">
              {category.name}
            </h3>
            <p className="max-w-md text-[14px] sm:text-[15px] leading-[1.55] text-muted">
              {category.description}
            </p>
          </div>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-stone text-ink transition-all duration-300 group-hover:border-wakefield-green group-hover:bg-wakefield-green group-hover:text-pure-white group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/products/${category.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-border-stone bg-pure-white transition-colors duration-300 hover:border-wakefield-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wakefield-green"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-soft-stone">
        <ImageReveal
          delay={typeof index === "number" ? Math.min(index * 0.05, 0.3) : 0}
          className="h-full w-full"
        >
          <div className="relative h-full w-full">
            <Image
              src={category.image}
              alt={category.imageAlt}
              fill
              unoptimized={isSvg}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.05]"
            />
          </div>
        </ImageReveal>

        {typeof index === "number" && (
          <span
            aria-hidden="true"
            className="absolute left-3 top-3 rounded-[2px] bg-pure-white/92 px-2 py-0.5 text-[11px] font-semibold tracking-[0.12em] text-ink backdrop-blur-xs"
          >
            0{index + 1}
          </span>
        )}

        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-wakefield-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-2">
          <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.015em] leading-[1.2] text-ink transition-colors group-hover:text-wakefield-green">
            {category.name}
          </h3>
          <p className="text-[14px] sm:text-[15px] leading-[1.55] text-muted line-clamp-3">
            {category.description}
          </p>
        </div>

        <div className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-wakefield-green">
          <span>{category.ctaLabel}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
