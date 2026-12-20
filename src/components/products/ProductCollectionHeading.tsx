"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";

export function ProductCollectionHeading() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inView = useInView(headingRef, { once: false, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative left-1/2 flex w-screen -translate-x-1/2 flex-col gap-5 border-b border-border-stone px-5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:px-8 lg:px-14">
      <motion.h2
        ref={headingRef}
        initial={reduceMotion ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
        animate={reduceMotion || inView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 24, filter: "blur(6px)" }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="shrink-0 whitespace-nowrap text-[clamp(54px,9vw,148px)] font-black uppercase leading-[0.78] tracking-[-0.08em] text-ink"
      >
        Products
      </motion.h2>
      <Link
        href="/products"
        className="inline-flex min-h-10 shrink-0 items-center gap-2 text-[13px] font-medium text-wakefield-green transition-colors hover:text-deep-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wakefield-green sm:text-[14px]"
      >
        Explore all products
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
