"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { categories } from "@/data/categories";
import type { Category } from "@/types/catalogue";

const mobileQuery = "(max-width: 1023px)";
const subscribeToMobile = (callback: () => void) => {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};
const getIsMobile = () => window.matchMedia(mobileQuery).matches;
const getServerIsMobile = () => false;

function CategoryCard({
  category,
  index,
  total,
  isInView,
  reduceMotion,
  isMobile,
  carouselRef,
}: {
  category: Category;
  index: number;
  total: number;
  isInView: boolean;
  reduceMotion: boolean;
  isMobile: boolean;
  carouselRef: React.RefObject<HTMLDivElement | null>;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInCarousel = useInView(cardRef, {
    root: carouselRef,
    once: isMobile,
    amount: 0.35,
  });
  const visible = isInView && (isMobile || cardInCarousel);
  const hiddenState = { y: 96, opacity: 0 };
  const visibleState = { y: 0, opacity: 1 };
  const categoryImage =
    category.slug === "floorings"
      ? "/images/about/materials/flooring.webp"
      : category.slug === "hardware"
        ? "/images/about/materials/hardware.webp"
      : category.slug === "door-fittings"
        ? "/images/about/materials/door-fittings.webp"
        : category.slug === "wpc-pvc"
          ? "/images/about/materials/wpc-pvc.webp"
          : category.image;

  return (
    <motion.div
      ref={cardRef}
      data-category-card
      className="h-[clamp(360px,48svh,560px)] min-h-0 w-[90%] flex-[0_0_90%] snap-start px-3 sm:w-[46vw] sm:flex-[0_0_46vw] sm:px-0 lg:w-auto lg:flex-[0_0_24%] will-change-transform"
      initial={reduceMotion ? false : hiddenState}
      animate={reduceMotion || visible ? visibleState : hiddenState}
      transition={{
        duration: reduceMotion ? 0 : visible ? 0.65 : 0.35,
        delay: reduceMotion || isMobile ? 0 : visible ? (index % 4) * 0.12 : 0,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
    >
      <Link
        href={`/products/${category.slug}`}
        className="group relative flex h-full w-full flex-col bg-[#d9d9d6]/65 px-3 pb-3 pt-9 backdrop-blur-[3px] transition-colors duration-500 ease-out hover:bg-wakefield-green focus-visible:bg-wakefield-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wakefield-green sm:px-4 sm:pb-4 sm:pt-10 xl:px-5 xl:pb-5"
      >
        <span className="relative z-10 block max-w-[95%] text-[clamp(18px,1.8vw,36px)] font-medium leading-[1.12] tracking-[-0.05em] text-ink">
          <span className="transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
            {category.name}
          </span>
        </span>

        <span className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 font-mono text-[12px] tracking-[0.08em] text-ink/80 transition-colors duration-300 group-hover:text-white/80 group-focus-visible:text-white/80 sm:text-[14px]">
          ({index + 1} — {total})
        </span>

        <div className="relative z-10 mt-auto grid grid-cols-[minmax(0,1fr)_minmax(82px,1.05fr)] items-end gap-2 sm:gap-3">
          <div className="flex h-full flex-col items-start justify-end">
            <p className="mb-3 line-clamp-4 text-[12px] leading-[1.3] text-ink transition-colors duration-300 group-hover:text-white group-focus-visible:text-white sm:text-[14px] xl:text-[15px]">
              {category.description}
            </p>
            <span className="inline-flex items-center gap-1 border-b border-wakefield-green pb-0.5 text-[12px] font-medium text-wakefield-green transition-colors group-hover:border-white group-hover:text-white group-focus-visible:border-white group-focus-visible:text-white sm:text-[14px]">
              <span>Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>

          <span className="relative block aspect-[1.08/0.72] overflow-hidden bg-[#c7c7c3]">
            <Image
              src={categoryImage}
              alt={category.imageAlt}
              fill
              unoptimized={categoryImage.endsWith(".svg")}
              sizes="(max-width: 1024px) 44vw, 24vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
            />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function OrbitalCategories() {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useSyncExternalStore(subscribeToMobile, getIsMobile, getServerIsMobile);
  const sectionInView = useInView(sectionRef, { once: isMobile, amount: 0.25 });
  const isInView = useInView(carouselRef, { once: isMobile, amount: 0.35 });

  const moveCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    carousel.scrollBy({
      left: direction * carousel.clientWidth * 0.82,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="product-categories-heading"
      className="relative flex h-svh min-h-[680px] items-center overflow-hidden border-b border-border-stone bg-pure-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e5e6e2 1px, transparent 1px), linear-gradient(to bottom, #e5e6e2 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />
      <div className="relative mx-auto flex h-full w-full flex-col pb-[5svh] pt-[9svh] sm:px-6 lg:px-8">
        <div className="relative z-10 mb-5 flex items-end justify-between gap-4 px-4 sm:mb-7 sm:px-0">
          <motion.h2
            id="product-categories-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={reduceMotion || sectionInView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 24, filter: "blur(6px)" }}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="whitespace-nowrap text-[clamp(54px,9vw,148px)] font-black uppercase leading-[0.78] tracking-[-0.08em] text-ink"
          >
            Materials
          </motion.h2>
          <div className="mb-1 hidden shrink-0 items-center gap-2 lg:flex sm:gap-3">
            <button
              type="button"
              aria-label="Previous product categories"
              onClick={() => moveCarousel(-1)}
              className="flex h-10 w-10 items-center justify-center border border-ink/35 text-ink transition-colors duration-300 hover:border-wakefield-green hover:bg-wakefield-green hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-12 sm:w-12"
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next product categories"
              onClick={() => moveCarousel(1)}
              className="flex h-10 w-10 items-center justify-center border border-ink/35 text-ink transition-colors duration-300 hover:border-wakefield-green hover:bg-wakefield-green hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-12 sm:w-12"
            >
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          data-lenis-prevent-horizontal
          className="relative z-10 flex h-[clamp(440px,58svh,660px)] min-h-0 shrink-0 snap-x snap-mandatory overflow-x-auto overflow-y-hidden pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
        >
          {categories.map((category, index) => (
            <CategoryCard
              key={category.slug}
              category={category}
              index={index}
              total={categories.length}
              isInView={isInView}
              reduceMotion={Boolean(reduceMotion)}
                isMobile={isMobile}
              carouselRef={carouselRef}
            />
          ))}
        </div>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion || sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
          className="relative z-10 mt-4 px-4 text-[12px] font-medium tracking-[0.01em] text-muted sm:mt-5 sm:px-0 sm:text-[13px]"
        >
          Explore our product categories
        </motion.p>
      </div>
    </section>
  );
}
