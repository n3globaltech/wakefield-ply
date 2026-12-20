"use client";

import { useEffect, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const { props: mobileHero } = getImageProps({
  src: "/images/hero/living-room-mobile.webp",
  alt: "Warm contemporary living room with wood paneling and sculptural coffee tables",
  fill: true,
  sizes: "100vw",
});

export function HomeHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [heroImageLoaded, setHeroImageLoaded] = useState(false);
  const [preloaderFinished, setPreloaderFinished] = useState(false);
  const [heroImageRevealed, setHeroImageRevealed] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setPreloaderFinished(true);
      return;
    }

    const handleReady = () => setPreloaderFinished(true);
    window.addEventListener("wakefield:landing-ready", handleReady);
    return () => window.removeEventListener("wakefield:landing-ready", handleReady);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (heroImageLoaded && (heroImageRevealed || shouldReduceMotion)) {
      window.dispatchEvent(new Event("wakefield:hero-ready"));
    }
  }, [heroImageLoaded, heroImageRevealed, shouldReduceMotion]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.12]);

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden bg-pure-white text-pure-white"
    >
      {/* Exact framer-1hh8ruw 100dvh flex-row 50/50 split */}
      <div className="relative flex h-[100dvh] min-h-[640px] w-full flex-row items-center justify-center">
        {/* Background Image (framer-9bctqw): slow spring settle + scroll parallax */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: parallaxY, scale: imageScrollScale }
          }
          className="absolute inset-0 will-change-transform"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { scale: 1.1, y: 17 }
            }
            animate={{ scale: 1, y: 0 }}
            transition={{
              type: "spring",
              bounce: 0,
              duration: 1.8,
            }}
            className="relative h-full w-full will-change-transform"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { clipPath: "inset(100% 0 0 0)" }}
              animate={
                shouldReduceMotion || (heroImageLoaded && preloaderFinished)
                  ? { clipPath: "inset(0 0 0 0)" }
                  : { clipPath: "inset(100% 0 0 0)" }
              }
              transition={{
                duration: 0.78,
                ease: [0.76, 0, 0.24, 1],
              }}
              onAnimationComplete={() => {
                if (heroImageLoaded && preloaderFinished) {
                  setHeroImageRevealed(true);
                }
              }}
              className="absolute inset-0 overflow-hidden"
            >
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet={mobileHero.srcSet}
                  sizes="100vw"
                />
                <Image
                  src="/images/hero/living-room-desktop.webp"
                  alt={mobileHero.alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="100vw"
                  onLoad={() => setHeroImageLoaded(true)}
                  className="object-cover object-center"
                />
              </picture>
              {/* The scrim reveals with the image. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-ink/25 lg:bg-gradient-to-l lg:from-ink/55 lg:via-ink/35 lg:to-ink/10"
              />
            </motion.div>
          </motion.div>


        </motion.div>

        {/* Left 50% empty architectural spacer (framer-1gfzyh7 hidden-hs3fwc) */}
        <div className="hidden lg:block lg:flex-1 h-full" aria-hidden="true" />

        {/* Right 50% Editorial Statement + CTA (framer-8x31pg) */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: contentY, opacity: contentOpacity }
          }
          className="relative z-10 flex h-full flex-1 flex-col justify-around px-6 pt-20 pb-12 sm:px-10 lg:px-14 lg:pt-24 lg:pb-16"
        >
          {heroImageLoaded && (heroImageRevealed || shouldReduceMotion) && (
            <>
              <div className="max-w-xl space-y-5 drop-shadow-[0_2px_14px_rgba(0,0,0,0.22)]">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="text-[32px] sm:text-[40px] lg:text-[44px] xl:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-pure-white"
            >
              Materials That Shape Better Spaces.
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.12,
                ease: "easeOut",
              }}
              className="text-[18px] sm:text-[21px] lg:text-[23px] font-normal tracking-[-0.015em] leading-[1.35] text-pure-white/95"
            >
              Explore plywood, hardware and interior solutions for the spaces you
              imagine — crafted for furniture, kitchens and modern interiors.
            </motion.p>
              </div>

              {/* Bottom Action Link (framer-gt5bj7-container) */}
              <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.24,
              ease: "easeOut",
            }}
            className="flex flex-wrap items-center gap-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]"
          >
            <Link
              href="/products"
              className="group relative inline-flex min-h-[44px] items-center gap-2.5 text-[20px] sm:text-[22px] font-medium tracking-[-0.02em] text-pure-white"
            >
              <span>Explore Products</span>
              <ArrowUpRight
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 right-0 h-[1px] origin-left scale-x-0 bg-pure-white transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>

              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
