"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";

type StickyScaleShowcaseProps = {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  heading: string;
  ctaLabel?: string;
  ctaHref?: string;
};

/**
 * Future Label /about signature sticky scale-up sequence:
 * A centered architectural frame scales smoothly from 0.64 to 1.0 full-bleed
 * inside a sticky 100svh viewport track as the user scrolls.
 */
export function StickyScaleShowcase({
  imageSrc,
  imageAlt,
  eyebrow,
  heading,
  ctaLabel = "Explore Our Products",
  ctaHref = "/products",
}: StickyScaleShowcaseProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const isSvg = imageSrc.endsWith(".svg");

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.75], [0.64, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0.68, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.42, 0.78], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.42, 0.78], [28, 0]);

  if (shouldReduceMotion) {
    return (
      <section className="relative bg-warm-white py-12">
        <div className="relative mx-auto aspect-[16/9] max-h-[82vh] w-full overflow-hidden bg-deep-forest">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            unoptimized={isSvg}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/45" />
          <div className="relative z-10 flex h-full items-end pb-14">
            <Container>
              <div className="max-w-2xl space-y-4 text-pure-white">
                <EyebrowLabel tone="light">{eyebrow}</EyebrowLabel>
                <h2 className="text-[32px] sm:text-[46px] font-semibold leading-[1.08]">
                  {heading}
                </h2>
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2 text-[17px] font-medium text-pure-white underline underline-offset-4"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Container>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      className="relative h-[165vh] bg-warm-white border-b border-border-stone"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        <motion.div
          style={{ scale, opacity }}
          className="relative h-full w-full overflow-hidden bg-deep-forest will-change-transform"
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            unoptimized={isSvg}
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/25 to-ink/20"
          />

          <motion.div
            style={{ opacity: textOpacity, y: textY }}
            className="relative z-10 flex h-full items-end pb-14 sm:pb-20"
          >
            <Container>
              <div className="max-w-2xl space-y-4 text-pure-white">
                <EyebrowLabel tone="light">{eyebrow}</EyebrowLabel>
                <h2 className="text-[30px] sm:text-[44px] lg:text-[54px] font-semibold tracking-[-0.025em] leading-[1.06]">
                  {heading}
                </h2>
                <Link
                  href={ctaHref}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-[17px] sm:text-[19px] font-medium text-pure-white"
                >
                  <span className="border-b border-pure-white/45 pb-0.5 transition-colors group-hover:border-pure-white">
                    {ctaLabel}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Container>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
