"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { categories } from "@/data/categories";

export function EditorialMarquee() {
  const shouldReduceMotion = useReducedMotion();
  const items = [...categories, ...categories];

  if (shouldReduceMotion) {
    return (
      <div className="border-b border-border-stone bg-pure-white py-4 overflow-x-auto">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products/${cat.slug}`}
              className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink hover:text-wakefield-green"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="Wakefield eight showroom categories"
      className="relative w-full overflow-hidden border-b border-border-stone bg-pure-white py-4 sm:py-5 select-none"
    >
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {items.map((cat, idx) => (
          <Link
            key={`${cat.slug}-${idx}`}
            href={`/products/${cat.slug}`}
            className="group inline-flex items-center gap-10 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-ink/80 transition-colors hover:text-wakefield-green"
          >
            <span>{cat.name}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-wakefield-green/60"
            />
          </Link>
        ))}
      </motion.div>
    </div>
  );
}
