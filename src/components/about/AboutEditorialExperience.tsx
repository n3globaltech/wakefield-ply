"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";

const pillars = [
  {
    id: "solution",
    index: "01",
    tab: "Complete Solution",
    eyebrow: "Complete Interior Solution",
    headline: "Everything Your Interior Needs. All in One Place.",
    body: "Wakefield Ply specializes in premium-quality plywood and allied interior products. With a focus on quality, innovation, and reliable service, we provide comprehensive solutions for the construction and interior design industries.",
    image: "/images/craftsmanship/scandinavian-dining-nook.webp",
    imageAlt: "Complete warm timber interior crafted with Wakefield plywood and finishes",
    metric: "1991",
    metricLabel: "Established in Kannur, Kerala",
  },
  {
    id: "mission",
    index: "02",
    tab: "Our Mission",
    eyebrow: "Mission",
    headline: "Superior Solutions for Living & Working Spaces.",
    body: "To provide superior solutions that enhance living and working spaces while maintaining the highest standards of quality, service, and environmental responsibility.",
    image: "/images/categories/plywood/plywood-showcase-desktop.webp",
    imageAlt: "Wakefield calibrated plywood, marine sheets and architectural veneer showroom",
    metric: "8+",
    metricLabel: "Core Interior Material Categories",
  },
  {
    id: "vision",
    index: "03",
    tab: "Our Vision",
    eyebrow: "Vision",
    headline: "India’s Most Trusted Brand in Premium Wood Products.",
    body: "To be India’s most trusted brand in premium wood products, setting benchmarks for quality, innovation, and sustainability.",
    image: "/images/craftsmanship/wakefield-craftsmanship.webp",
    imageAlt: "Precision woodworking and architectural interior craftsmanship",
    metric: "4",
    metricLabel: "Global & National Partner Brands",
  },
];

const EASE = [0.76, 0, 0.24, 1] as const;

export function AboutEditorialExperience() {
  const reduceMotion = useReducedMotion();
  const [activePillar, setActivePillar] = useState(pillars[0].id);
  const heroRef = useRef<HTMLElement | null>(null);
  const storyRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 110, damping: 24 });
  const heroImgY = useTransform(smoothHero, [0, 1], ["0%", "14%"]);
  const heroTextY = useTransform(smoothHero, [0, 1], ["0%", "18%"]);
  const heroOpacity = useTransform(smoothHero, [0, 0.75], [1, 0.15]);

  const { scrollYProgress: storyScroll } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });
  const smoothStory = useSpring(storyScroll, { stiffness: 100, damping: 24 });
  const storyImgParallax = useTransform(smoothStory, [0, 1], [36, -36]);

  const currentPillar = pillars.find((p) => p.id === activePillar) ?? pillars[0];

  return (
    <div className="bg-[#F3EFEA] text-ink">
      {/* 1. Cinematic Masked Editorial Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#161916] text-pure-white"
      >
        <motion.div
          style={reduceMotion ? undefined : { y: heroImgY }}
          className="absolute inset-0 will-change-transform"
        >
          <motion.div
            initial={reduceMotion ? false : { scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: EASE }}
            className="relative h-full w-full"
          >
            <Image
              src="/images/hero/interior-hero.jpg"
              alt="Architectural interior with natural wood finishes"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/30"
          />
        </motion.div>

        <motion.div
          style={reduceMotion ? undefined : { y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 mx-auto grid w-full max-w-[1600px] gap-8 px-6 pb-16 pt-28 sm:px-12 sm:pb-20 lg:grid-cols-12 lg:items-end lg:px-14"
        >
          <div className="lg:col-span-8">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-[12px] font-semibold uppercase tracking-[0.2em] text-pure-white/75"
            >
              Wakefield Plywoods · Since 1991
            </motion.p>
            <div className="overflow-hidden pt-2">
              <motion.h1
                initial={reduceMotion ? false : { y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, ease: EASE }}
                className="text-[clamp(52px,8.5vw,134px)] font-medium uppercase leading-[0.86] tracking-[-0.06em]"
              >
                About Us
              </motion.h1>
            </div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: "easeOut" }}
            className="lg:col-span-4 lg:pb-2"
          >
            <p className="max-w-md text-[16px] leading-[1.6] text-pure-white/90 sm:text-[18px]">
              Everything your interior needs, all in one place — supplying calibrated plywood, architectural hardware, and surfaces from Valapattanam, Kannur.
            </p>
            <a
              href="#ecosystem"
              className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-pure-white/85 transition-colors hover:text-pure-white"
            >
              <span>Explore Our Philosophy</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Interactive 3-Pillar Ecosystem (Complete Solution / Mission / Vision) */}
      <section
        id="ecosystem"
        aria-labelledby="ecosystem-heading"
        className="scroll-mt-16 border-b border-ink/10 bg-[#F3EFEA] px-6 py-20 sm:px-12 sm:py-28 lg:px-14 lg:py-32"
      >
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col justify-between gap-6 border-b border-ink/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-wakefield-green">
                • &nbsp;Our Ecosystem
              </p>
              <h2
                id="ecosystem-heading"
                className="mt-3 text-[clamp(32px,4.5vw,60px)] font-medium leading-[0.98] tracking-[-0.045em]"
              >
                Complete Interior Solution
              </h2>
            </div>

            {/* Interactive LayoutId Tab Switcher (Future Label style) */}
            <div
              role="tablist"
              aria-label="Company Philosophy Pillars"
              className="inline-flex flex-wrap gap-1.5 rounded-full bg-ink/[0.06] p-1.5"
            >
              {pillars.map((pillar) => {
                const isActive = pillar.id === activePillar;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillar(pillar.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                      isActive ? "text-pure-white" : "text-ink/70 hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="about-pillar-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative z-10">
                      {pillar.index} · {pillar.tab}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Pillar Stage */}
          <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-wakefield-green">
                    {currentPillar.index} — {currentPillar.eyebrow}
                  </p>
                  <h3 className="text-[clamp(28px,3.6vw,48px)] font-medium leading-[1.06] tracking-[-0.04em] text-ink">
                    {currentPillar.headline}
                  </h3>
                  <p className="max-w-xl text-[17px] leading-[1.68] text-ink/80 sm:text-[19px]">
                    {currentPillar.body}
                  </p>

                  <div className="flex items-baseline gap-4 border-t border-ink/15 pt-6">
                    <span className="text-[44px] font-medium leading-none tracking-[-0.05em] text-ink sm:text-[56px]">
                      {currentPillar.metric}
                    </span>
                    <span className="text-[13px] font-medium uppercase tracking-[0.1em] text-muted">
                      {currentPillar.metricLabel}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.image}
                  initial={
                    reduceMotion
                      ? false
                      : { clipPath: "inset(8% 0 8% 0)", opacity: 0.4, scale: 1.04 }
                  }
                  animate={{ clipPath: "inset(0% 0 0% 0)", opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0.3 }}
                  transition={{ duration: 0.65, ease: EASE }}
                  className="relative aspect-[16/11] w-full overflow-hidden bg-soft-stone"
                >
                  <Image
                    src={currentPillar.image}
                    alt={currentPillar.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Parallax Story + Partner Brands */}
      <section
        ref={storyRef}
        id="our-story"
        className="scroll-mt-16 bg-pure-white px-6 py-20 sm:px-12 sm:py-28 lg:px-14 lg:py-32"
      >
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <motion.div
              style={reduceMotion ? undefined : { y: storyImgParallax }}
              className="relative aspect-[4/5] w-full overflow-hidden bg-soft-stone will-change-transform"
            >
              <Image
                src="/images/categories/laminates/laminates-cover.jpg"
                alt="Decorative laminate and timber surfaces"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </div>

          <div className="flex flex-col items-start lg:col-span-7">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-wakefield-green">
                • &nbsp;Our Story
              </p>
              <h2 className="mt-4 text-[clamp(30px,4vw,52px)] font-medium leading-[1.05] tracking-[-0.045em]">
                Three Decades of Trusted Plywood Solutions
              </h2>
              <div className="mt-6 max-w-2xl space-y-5 text-[17px] leading-[1.65] text-ink/80 sm:text-[18px]">
                <p>
                  From humble beginnings in 1991, Wakefield has grown into a supplier of plywood, veneer sheets, doors, ceramic roofing tiles and rain gutters across India.
                </p>
                <p>
                  Based in Valapattanam, Kannur, we select quality raw materials and combine skilled craftsmanship with modern machinery—bringing lasting finishes to residential and commercial spaces.
                </p>
              </div>
              <Link
                href="/products"
                className="mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 text-[14px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-wakefield-green hover:text-wakefield-green"
              >
                <span>Explore Our Products</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>

            <div className="mt-12 w-full border-t border-ink/10 pt-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted">
                Authorized Brand Ecosystem
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
                {brands
                  .filter((brand) => brand.published)
                  .map((brand) => (
                    <Link
                      key={brand.slug}
                      href={`/brands/${brand.slug}`}
                      className="group inline-flex items-center gap-1 text-[20px] font-bold tracking-[-0.04em] text-ink transition-colors hover:text-wakefield-green sm:text-[24px]"
                    >
                      <span>{brand.name}</span>
                      <ArrowUpRight
                        className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dark Contrast BNI Community Banner */}
      <section
        className="bg-deep-forest px-6 py-16 text-pure-white sm:px-12 sm:py-24 lg:px-14"
        aria-labelledby="bni-membership-heading"
      >
        <div className="mx-auto grid max-w-[1600px] items-center gap-8 sm:gap-12 lg:grid-cols-[1fr_auto]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/65">
              Our Community
            </p>
            <h2
              id="bni-membership-heading"
              className="mt-3 text-[clamp(34px,5vw,64px)] font-medium leading-[0.98] tracking-[-0.055em]"
            >
              Proud BNI Member
            </h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-[1.65] text-white/85 sm:text-[18px]">
              Wakefield is proud to be part of BNI, connecting with a community of business professionals through trusted relationships, referrals and collaboration.
            </p>
          </motion.div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="flex justify-start lg:justify-end"
          >
            <Image
              src="/images/about/bni-proud-member.png"
              alt="BNI Proud Member"
              width={200}
              height={135}
              className="h-auto w-[176px] sm:w-[210px]"
            />
          </motion.div>
        </div>
      </section>

      {/* 5. Materials We Supply Grid */}
      <section className="bg-[#F3EFEA] px-6 py-20 sm:px-12 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="text-[30px] font-medium tracking-[-0.045em] sm:text-[44px]">
              Materials We Supply
            </h2>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-wakefield-green hover:underline underline-offset-4 sm:text-[14px]"
            >
              All products <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 sm:gap-x-5">
            {categories.map((category, index) => (
              <motion.div
                key={category.slug}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={`/products/${category.slug}`} className="group block min-w-0">
                  <div className="relative aspect-[4/5] overflow-hidden bg-soft-stone">
                    <Image
                      src={
                        category.slug === "floorings"
                          ? "/images/about/materials/flooring.webp"
                          : category.slug === "hardware"
                            ? "/images/about/materials/hardware.webp"
                            : category.slug === "door-fittings"
                              ? "/images/about/materials/door-fittings.webp"
                              : category.slug === "wpc-pvc"
                                ? "/images/about/materials/wpc-pvc.webp"
                                : category.image
                      }
                      alt={category.imageAlt}
                      fill
                      unoptimized={
                        category.slug !== "floorings" &&
                        category.slug !== "hardware" &&
                        category.slug !== "door-fittings" &&
                        category.slug !== "wpc-pvc" &&
                        category.image.endsWith(".svg")
                      }
                      sizes="(min-width: 640px) 25vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-2.5 flex items-center justify-between gap-2 text-[14px] font-medium">
                    {category.name}{" "}
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-wakefield-green transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
