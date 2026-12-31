"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Layers,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { categories } from "@/data/categories";
import { team } from "@/data/team";
import { brands } from "@/data/brands";
import { ScrollWordReveal } from "@/components/motion/ScrollWordReveal";

const heroStripImages = [
  {
    src: "/images/craftsmanship/wakefield-plywood.webp",
    alt: "Calibrated Wakefield plywood sheets",
  },
  {
    src: "/images/craftsmanship/curved-veneer.webp",
    alt: "Curved architectural veneer craftsmanship",
  },
  {
    src: "/images/hero/interior-hero.jpg",
    alt: "Architectural timber interior crafted with Wakefield materials",
  },
  {
    src: "/images/craftsmanship/scandinavian-dining-nook.webp",
    alt: "Warm timber dining interior",
  },
  {
    src: "/images/craftsmanship/sunlit-scandinavian-living-room.webp",
    alt: "Sunlit living space with architectural wood finishes",
  },
];

const historyMilestones = [
  {
    year: "1991",
    scrubPercent: 0,
    title: "Wakefield is founded in Valapattanam, Kannur.",
    image: "/images/craftsmanship/wakefield-plywood.webp",
    imageAlt: "Precision layered Wakefield plywood",
    content:
      "Starting from humble beginnings in Kerala, Wakefield built its reputation on dependable timber, calibrated plywood, and honest service for builders and carpenters.",
  },
  {
    year: "2004",
    scrubPercent: 33,
    title: "Expansion into veneers, doors & roofing.",
    image: "/images/craftsmanship/curved-veneer.webp",
    imageAlt: "Curved wood veneer craftsmanship",
    content:
      "Broadened supply across India with natural veneer sheets, flush and engineered doors, ceramic roofing tiles, and architectural rain gutter systems.",
  },
  {
    year: "2016",
    scrubPercent: 66,
    title: "Architectural hardware & modular systems.",
    image: "/images/craftsmanship/wakefield-craftsmanship.webp",
    imageAlt: "Precision woodworking and hardware fitting",
    content:
      "Partnered with leading hardware and modular kitchen brands to unite hinges, channels, smart locks, and surfaces under one trusted roof.",
  },
  {
    year: "2026",
    scrubPercent: 100,
    title: "One complete interior solution hub.",
    image: "/images/categories/plywood/plywood-showcase-desktop.webp",
    imageAlt: "Wakefield complete interior showroom",
    content:
      "Serving architects, interior designers, contractors, and homeowners nationwide with 8+ material categories and 7 authorized partner brands.",
  },
];

const valuesList = [
  {
    icon: CheckCircle2,
    title: "Craftsmanship",
    description:
      "Skilled workmanship paired with modern precision machinery.",
  },
  {
    icon: Users,
    title: "Nimble",
    description:
      "Practical thinking and speed for every architectural build.",
  },
  {
    icon: TrendingUp,
    title: "Results-Oriented",
    description:
      "Consistent material quality and dependable project supply.",
  },
  {
    icon: Layers,
    title: "Responsible",
    description:
      "Transparent timber grades and sustainable material sourcing.",
  },
];

const communityStrip = [
  {
    src: "/images/about/bni/wakefield-bni-chapter-networking.webp",
    alt: "Wakefield team networking at BNI chapter meeting",
  },
  {
    src: "/images/about/bni/wakefield-bni-stage-team.webp",
    alt: "Wakefield and BNI chapter leadership on stage",
  },
  {
    src: "/images/about/bni/wakefield-bni-member-induction.webp",
    alt: "BNI member induction and recognition",
  },
  {
    src: "/images/about/bni/wakefield-bni-gold-club-member.webp",
    alt: "Proud BNI Gold Club Member",
  },
  {
    src: "/images/about/bni/wakefield-bni-plywood-presentation.webp",
    alt: "Presenting Wakefield plywood at BNI",
  },
  {
    src: "/images/about/bni/wakefield-bni-stage-team.webp",
    alt: "Wakefield and BNI chapter members",
  },
  {
    src: "/images/about/bni/wakefield-bni-chapter-networking.webp",
    alt: "BNI business networking in Kannur",
  },
  {
    src: "/images/about/bni/wakefield-bni-member-induction.webp",
    alt: "BNI referral partnership moment",
  },
  {
    src: "/images/about/bni/wakefield-bni-gold-club-member.webp",
    alt: "BNI Malabar Gold Club Member",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutEditorialExperience() {
  const reduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const publishedBrands = brands.filter((b) => b.published);

  // =========================================================================
  // 1. HERO: 5-image full-bleed bottom strip -> center image zooms full screen
  // =========================================================================
  const heroTrackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroTrackRef,
    offset: ["start start", "end end"],
  });
  const smoothHero = useSpring(heroProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const headOpacity = useTransform(smoothHero, [0, 0.3], [1, 0]);
  const headY = useTransform(smoothHero, [0, 0.34], [0, -70]);
  const leftStripX = useTransform(smoothHero, [0, 0.65], ["0vw", "-46vw"]);
  const rightStripX = useTransform(smoothHero, [0, 0.65], ["0vw", "46vw"]);
  const sideStripOpacity = useTransform(smoothHero, [0.38, 0.72], [1, 0]);

  const centerWidth = useTransform(smoothHero, [0, 0.75], ["22vw", "100vw"]);
  const centerHeight = useTransform(smoothHero, [0, 0.75], ["20svh", "100svh"]);
  const centerBottom = useTransform(smoothHero, [0, 0.75], ["3svh", "0svh"]);
  const centerRadius = useTransform(smoothHero, [0, 0.7], [7, 0]);
  const centerImgScale = useTransform(smoothHero, [0, 0.9], [1, 1.06]);

  const currentMilestone = historyMilestones[activeSlide] ?? historyMilestones[0];

  return (
    <div className="bg-pure-white text-ink">
      {/* =====================================================================
          1. HERO — Green Grid + Edge-to-Edge 5-Image Strip -> Center Zooms Full Screen
         ===================================================================== */}
      <div
        ref={heroTrackRef}
        data-about-hero
        className="relative h-[155svh] bg-deep-forest text-pure-white"
      >
        <section
          aria-label="About Us Hero"
          className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden bg-deep-forest"
        >
          {/* Subtle architectural grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />

          {/* Top Eyebrow + Split-Text Masked Heading */}
          <motion.div
            style={reduceMotion ? undefined : { opacity: headOpacity, y: headY }}
            className="relative z-10 mx-auto flex flex-1 flex-col items-center justify-center px-6 pt-16 text-center"
          >
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, ease: EASE }}
              className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/75"
            >
              About Us
            </motion.p>

            <h1 className="max-w-4xl text-[clamp(38px,5.6vw,84px)] font-medium leading-[1.04] tracking-[-0.045em] text-pure-white">
              <span className="block overflow-hidden pb-[0.16em] -mb-[0.12em]">
                <motion.span
                  initial={reduceMotion ? false : { y: "100%", opacity: 0, filter: "blur(8px)" }}
                  animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="block"
                >
                  Interior craft with
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.16em] -mb-[0.12em]">
                <motion.span
                  initial={reduceMotion ? false : { y: "100%", opacity: 0, filter: "blur(8px)" }}
                  animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
                  className="block"
                >
                  lasting values.
                </motion.span>
              </span>
            </h1>
          </motion.div>

          {/* Bottom Edge-to-Edge 5-Image Strip */}
          <div className="relative z-10 flex w-full justify-center pb-[3svh]">
            <div className="flex w-[114vw] shrink-0 items-end justify-center gap-3 sm:gap-5 lg:gap-6">
              {/* Left 2 images */}
              <motion.div
                style={
                  reduceMotion
                    ? undefined
                    : { x: leftStripX, opacity: sideStripOpacity }
                }
                className="flex items-end gap-3 sm:gap-5 lg:gap-6"
              >
                <motion.figure
                  initial={reduceMotion ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
                  className="relative h-[26svh] w-[24vw] shrink-0 overflow-hidden rounded-[6px] bg-white/10"
                >
                  <Image
                    src={heroStripImages[0].src}
                    alt={heroStripImages[0].alt}
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </motion.figure>
                <motion.figure
                  initial={reduceMotion ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
                  className="relative h-[22svh] w-[20vw] shrink-0 overflow-hidden rounded-[6px] bg-white/10"
                >
                  <Image
                    src={heroStripImages[1].src}
                    alt={heroStripImages[1].alt}
                    fill
                    sizes="22vw"
                    className="object-cover"
                  />
                </motion.figure>
              </motion.div>

              {/* Center slot spacer matching initial center figure (22vw x 20svh) */}
              <div
                aria-hidden="true"
                className="h-[20svh] w-[22vw] shrink-0"
              />

              {/* Right 2 images */}
              <motion.div
                style={
                  reduceMotion
                    ? undefined
                    : { x: rightStripX, opacity: sideStripOpacity }
                }
                className="flex items-end gap-3 sm:gap-5 lg:gap-6"
              >
                <motion.figure
                  initial={reduceMotion ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
                  className="relative h-[22svh] w-[20vw] shrink-0 overflow-hidden rounded-[6px] bg-white/10"
                >
                  <Image
                    src={heroStripImages[3].src}
                    alt={heroStripImages[3].alt}
                    fill
                    sizes="22vw"
                    className="object-cover"
                  />
                </motion.figure>
                <motion.figure
                  initial={reduceMotion ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
                  className="relative h-[26svh] w-[24vw] shrink-0 overflow-hidden rounded-[6px] bg-white/10"
                >
                  <Image
                    src={heroStripImages[4].src}
                    alt={heroStripImages[4].alt}
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </motion.figure>
              </motion.div>
            </div>
          </div>

          {/* Center Hero Image that Zooms from Strip Slot to Full Screen */}
          <motion.figure
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: EASE }}
            style={
              reduceMotion
                ? {
                    width: "100vw",
                    height: "75svh",
                    bottom: 0,
                    borderRadius: 0,
                  }
                : {
                    width: centerWidth,
                    height: centerHeight,
                    bottom: centerBottom,
                    borderRadius: centerRadius,
                  }
            }
            className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 overflow-hidden bg-soft-stone shadow-2xl will-change-[width,height,border-radius]"
          >
            <motion.div
              style={reduceMotion ? undefined : { scale: centerImgScale }}
              className="relative h-full w-full"
            >
              <Image
                src={heroStripImages[2].src}
                alt={heroStripImages[2].alt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.figure>
        </section>
      </div>

      {/* =====================================================================
          2. WHO WE ARE + MISSION / VISION (Curved Wave Entry + ScrollWordReveal)
         ===================================================================== */}
      <WhoWeAreSection />

      {/* =====================================================================
          3 & 4. OUR JOURNEY (Sticky) -> OUR VALUES (Slides Up Over Top)
             Matches the Materials -> About Us sticky-overlap transition
         ===================================================================== */}
      <div className="relative">
        <div className="sticky top-0 z-0 min-h-[100svh]">
          <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#F2F2EF] pb-8 pt-16 sm:pb-24 sm:pt-24">
            <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-12 lg:px-14">
              <SplitLineReveal className="text-[clamp(44px,8.2vw,132px)] font-black uppercase leading-[0.82] tracking-[-0.07em] text-ink">
                Our Journey
              </SplitLineReveal>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-10 lg:h-[520px] lg:flex-row lg:gap-4">
            {historyMilestones.map((item, idx) => {
              const isActive = idx === activeSlide;
              return (
                <motion.article
                  key={item.year}
                  layout
                  onClick={() => setActiveSlide(idx)}
                  transition={{ duration: 0.55, ease: EASE }}
                  className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[6px] border transition-colors duration-300 ${
                    isActive
                      ? "border-ink/15 bg-pure-white p-4 sm:p-8 lg:flex-[5.2]"
                      : "border-ink/10 bg-pure-white px-4 py-2.5 lg:min-w-[140px] lg:flex-1 lg:p-0"
                  }`}
                >
                  {isActive && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-ink/35"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-ink/35"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-ink/35"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-ink/35"
                      />
                    </>
                  )}

                  {/* Top Row: Year + Image */}
                  <div
                    className={`flex ${
                      isActive
                        ? "items-start justify-between gap-6"
                        : "h-full flex-col justify-between"
                    }`}
                  >
                    <motion.p
                      layout="position"
                      className={`font-normal leading-[0.88] tracking-[-0.05em] transition-colors ${
                        isActive
                          ? "text-[clamp(56px,6.5vw,104px)] text-ink"
                          : "px-5 pt-5 text-[clamp(32px,2.8vw,46px)] text-ink/40 group-hover:text-ink"
                      }`}
                    >
                      {item.year}
                    </motion.p>

                    <motion.div
                      layout
                      transition={{ duration: 0.55, ease: EASE }}
                      className={`relative overflow-hidden bg-soft-stone ${
                        isActive
                          ? "hidden aspect-[4/4.4] w-[240px] shrink-0 rounded-[4px] sm:block xl:w-[310px]"
                          : "mt-4 hidden w-full flex-1 lg:block"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes={isActive ? "310px" : "220px"}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.div>
                  </div>

                  {/* Bottom Row: Title + Description (only when expanded) */}
                  <AnimatePresence mode="popLayout">
                    {isActive && (
                      <motion.div
                        initial={
                          reduceMotion
                            ? false
                            : { opacity: 0, y: 10, filter: "blur(4px)" }
                        }
                        animate={{
                          opacity: 1,
                          y: 0,
                          filter: "blur(0px)",
                        }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="mt-8 grid gap-4 border-t border-ink/10 pt-5 sm:grid-cols-12 sm:gap-6"
                      >
                        <h3 className="text-[20px] font-medium leading-[1.22] tracking-[-0.03em] text-ink sm:col-span-5 sm:text-[24px]">
                          {item.title}
                        </h3>
                        <p className="text-[15px] leading-[1.6] text-ink/60 sm:col-span-7">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-10">
            <div className="relative h-10 w-full select-none">
              <div className="flex h-4 items-end justify-between">
                {Array.from({ length: 49 }).map((_, idx) => {
                  const isMajor = idx % 8 === 0;
                  return (
                    <span
                      key={idx}
                      className={`w-px bg-ink/20 ${isMajor ? "h-3.5" : "h-1.5"}`}
                    />
                  );
                })}
              </div>

              <motion.div
                animate={{ left: `${currentMilestone.scrubPercent}%` }}
                transition={{ duration: 0.55, ease: EASE }}
                className="absolute top-0 h-5 w-0.5 -translate-x-1/2 bg-ink"
              />

              <div className="relative mt-2 flex justify-between font-mono text-[11px] uppercase tracking-[0.12em]">
                {historyMilestones.map((item, idx) => (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`cursor-pointer transition-colors ${
                      idx === activeSlide
                        ? "font-semibold text-ink"
                        : "text-ink/40 hover:text-ink/75"
                    }`}
                  >
                    {item.year}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
        </div>
        {/* 100svh scroll marker so Our Values slides up smoothly over Our Journey */}
        <div aria-hidden="true" className="h-[100svh]" />

      {/* =====================================================================
          4. OUR VALUES + QUALITY & PRECISION + BNI COMMUNITY COVERFLOW
             (MotiveOne b-values pattern: -mt-[100svh], z-20, green fluted gradient)
         ===================================================================== */}
      <section className="relative z-20 -mt-[100svh] overflow-hidden bg-[#0A2016] px-6 pb-0 pt-20 text-pure-white shadow-[0_-24px_60px_rgba(0,0,0,0.4)] sm:px-12 sm:pt-28 lg:px-14">
        {/* Moving emerald spotlight gradient */}
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? undefined
              : {
                  backgroundPosition: ["15% 25%", "85% 55%", "30% 80%", "15% 25%"],
                }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(40,168,98,0.75) 0%, rgba(20,88,53,0.6) 45%, rgba(8,28,18,0.35) 100%)",
            backgroundSize: "190% 190%",
          }}
        />

        {/* Static vertical fluted texture clearly visible across the entire section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.09) 0px, rgba(255,255,255,0.02) 18px, rgba(0,0,0,0.52) 42px, rgba(0,0,0,0.2) 56px)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1600px]">
          <SplitLineReveal className="text-[clamp(48px,8.2vw,132px)] font-black uppercase leading-[0.82] tracking-[-0.07em] text-pure-white">
            Our Values
          </SplitLineReveal>

          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:mt-14 sm:gap-x-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
            {valuesList.map((val, idx) => {
              const Icon = val.icon;
              return (
                <BlurReveal
                  key={val.title}
                  delay={idx * 0.08}
                  className="space-y-2.5 sm:space-y-4 lg:px-8 lg:pb-8 lg:first:pl-0 lg:last:pr-0"
                >
                  <Icon
                    className="h-4 w-4 text-white/90 sm:h-5 sm:w-5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-pure-white sm:text-[20px]">
                    {val.title}
                  </h3>
                  <p className="text-[13px] leading-[1.5] text-white/55 sm:text-[15px] sm:leading-[1.6]">
                    {val.description}
                  </p>
                </BlurReveal>
              );
            })}
          </div>

          {/* Quality & Precision Split */}
          <div className="mt-24 pt-12 sm:mt-32">
            <BlurReveal>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                Quality &amp; Precision
              </p>
            </BlurReveal>

            <ScrollWordReveal
              text="Our skilled teams and modern machinery are the driving force behind every finish we deliver."
              className="mt-4 max-w-5xl text-[clamp(28px,4vw,56px)] font-semibold leading-[1.05] tracking-[-0.04em] text-pure-white"
            />

            <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <BlurReveal delay={0.1} className="space-y-6 text-[18px] leading-[1.6] text-white/85 sm:text-[21px] lg:col-span-5">
                <p>
                  None of our work would be possible without disciplined raw
                  material selection and reliable service.
                </p>
                <p className="text-white/70">
                  We ensure every sheet, veneer, and architectural fitting meets
                  the benchmarks required for lasting residential and commercial
                  interiors.
                </p>
              </BlurReveal>

              <div className="lg:col-span-7">
                <ImageClipReveal className="relative aspect-[16/9.5] w-full overflow-hidden rounded-[6px] bg-white/5">
                  <Image
                    src="/images/craftsmanship/wakefield-plywood.webp"
                    alt="Wakefield calibrated plywood craftsmanship"
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </ImageClipReveal>
              </div>
            </div>
          </div>

          {/* Community / BNI Scroll-Driven Coverflow Panel */}
          <BniCommunityCoverflow publishedBrandsCount={publishedBrands.length} />
        </div>
      </section>
      </div>

      <section aria-label="Our team" className="bg-warm-white px-6 py-16 sm:px-12 sm:py-20 lg:px-14">
        <div className="mx-auto max-w-[1600px]">
          <SplitLineReveal className="mb-8 text-[30px] font-medium tracking-[-0.045em] text-deep-forest sm:text-[44px]">
            Our Team
          </SplitLineReveal>
          <div className="isolate grid grid-cols-1 items-start gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-y-7 sm:gap-x-5 lg:grid-cols-5">
            {team.map(({ portrait, name, role }, index) => (
              <figure
                key={portrait.src}
                className="min-w-0 bg-warm-white max-sm:motion-safe:sticky"
                style={{ top: 72 + index * 12 }}
              >
                <div className="overflow-hidden bg-white">
                  <ImageClipReveal className="max-sm:transform-none! max-sm:opacity-100! max-sm:[clip-path:none]!">
                    <Image
                      src={portrait}
                      alt=""
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw"
                      className="aspect-[4/5] w-full object-cover object-top max-sm:max-h-[65svh]"
                    />
                  </ImageClipReveal>
                </div>
                {(name || role) && (
                  <figcaption className="mt-3">
                    <span className="block text-base font-medium tracking-[-0.03em] text-ink sm:text-xl">{name}</span>
                    <span className="mt-1 block text-sm text-wakefield-green">{role}</span>
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. MATERIALS WE SUPPLY
         ===================================================================== */}
      <section className="bg-[#F3EFEA] px-6 py-20 sm:px-12 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-8 flex items-end justify-between gap-4">
            <SplitLineReveal className="text-[30px] font-medium tracking-[-0.045em] sm:text-[44px]">
              Materials We Supply
            </SplitLineReveal>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-wakefield-green underline-offset-4 hover:underline sm:text-[14px]"
            >
              All products <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 sm:gap-x-5">
            {categories.map((category, idx) => (
              <motion.div
                key={category.slug}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 22, filter: "blur(6px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 4) * 0.06,
                  ease: EASE,
                }}
              >
                <Link
                  href={`/products/${category.slug}`}
                  className="group block min-w-0"
                >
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
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-wakefield-green transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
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

function WhoWeAreSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  });
  const waveScaleY = useTransform(
    smoothProgress,
    [0, 0.45, 0.85, 1],
    [0.25, 1.15, 0.45, 0]
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-30 bg-pure-white px-6 py-20 sm:px-12 sm:py-28 lg:px-14"
    >
      {/* Curved upward wave transition over the hero image */}
      <motion.div
        aria-hidden="true"
        style={
          reduceMotion
            ? { scaleY: 0 }
            : { scaleY: waveScaleY, transformOrigin: "bottom center" }
        }
        className="pointer-events-none absolute -top-[100px] left-0 right-0 h-[102px] w-full text-pure-white will-change-transform sm:-top-[140px] sm:h-[142px]"
      >
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="h-full w-full fill-current"
        >
          <path d="M0,160 C360,160 510,8 720,8 C930,8 1080,160 1440,160 L1440,160 L0,160 Z" />
        </svg>
      </motion.div>

      <div className="mx-auto max-w-[1600px]">
        <BlurReveal>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/70">
            Who We Are
          </p>
        </BlurReveal>

        <ScrollWordReveal
          text="Wakefield is the integrated interior partner that connects plywood, architectural surfaces, and hardware under one roof."
          className="mt-5 max-w-5xl text-[clamp(30px,4.2vw,58px)] font-medium leading-[1.06] tracking-[-0.04em] text-ink"
        />

        {/* Hairline split with center tee mark */}
        <div className="relative mt-16 border-t border-ink/15 pt-12 lg:mt-20">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[41.666%] top-[-1px] hidden h-3 w-px bg-ink lg:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[41.666%] top-[-1px] hidden h-px w-4 -translate-x-1/2 bg-ink lg:block"
          />

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-0">
            <div className="lg:col-span-5 lg:pr-12">
              <ImageClipReveal className="overflow-hidden rounded-[6px] bg-soft-stone">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/craftsmanship/scandinavian-dining-nook.webp"
                    alt="Complete interior crafted with Wakefield plywood and finishes"
                    fill
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </ImageClipReveal>
              <BlurReveal delay={0.12}>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50">
                  Valapattanam, Kannur · Since 1991
                </p>
              </BlurReveal>
            </div>

            <div className="divide-y divide-ink/15 lg:col-span-7 lg:border-l lg:border-ink/15 lg:pl-12">
              <BlurReveal
                delay={0.05}
                className="grid gap-4 pb-10 sm:grid-cols-12 sm:gap-6"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45 sm:col-span-3">
                  Mission
                </p>
                <p className="text-[20px] font-medium leading-[1.35] tracking-[-0.025em] text-ink sm:col-span-9 sm:text-[24px]">
                  To provide superior solutions that enhance living and working
                  spaces while maintaining the highest standards of quality,
                  service, and environmental responsibility.
                </p>
              </BlurReveal>

              <BlurReveal
                delay={0.14}
                className="grid gap-4 pt-10 sm:grid-cols-12 sm:gap-6"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/45 sm:col-span-3">
                  Vision
                </p>
                <p className="text-[20px] font-medium leading-[1.35] tracking-[-0.025em] text-ink sm:col-span-9 sm:text-[24px]">
                  To be India’s most trusted brand in premium wood products,
                  setting benchmarks for quality, innovation, and
                  sustainability.
                </p>
              </BlurReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BniCommunityCoverflow({
  publishedBrandsCount,
}: {
  publishedBrandsCount: number;
}) {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });
  const stripX = useTransform(smoothScroll, [0, 1], ["16%", "-16%"]);

  return (
    <div
      ref={panelRef}
      className="relative -mx-6 mt-20 overflow-hidden border-y border-white/10 bg-[#0A140F] px-0 py-14 text-center sm:mx-0 sm:mt-28 sm:rounded-[10px] sm:border sm:px-12 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10">
        <SplitLineReveal className="mx-auto max-w-2xl px-5 text-[clamp(36px,4.8vw,64px)] font-semibold leading-[1.02] tracking-[-0.045em] text-pure-white sm:px-0">
          Proud BNI Member &amp; Community.
        </SplitLineReveal>

        {/* Scroll-driven horizontal coverflow frame with corner brackets + green T crosshairs */}
        <div className="relative mx-auto mt-12 flex max-w-[1360px] items-center justify-center overflow-hidden border border-white/10 py-14 sm:py-16">
          {/* Corner brackets */}
          <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r border-t border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/25" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/25" />

          {/* Dashed center crosshairs */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px border-t border-dashed border-white/15"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px border-l border-dashed border-white/15"
          />
          {/* Green T marks on 4 edges */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-[#2F9E66]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-px w-4 -translate-x-1/2 bg-[#2F9E66]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 h-3 w-px -translate-x-1/2 bg-[#2F9E66]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 h-px w-4 -translate-x-1/2 bg-[#2F9E66]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-[#2F9E66]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 h-4 w-px -translate-y-1/2 bg-[#2F9E66]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 h-px w-3 -translate-y-1/2 bg-[#2F9E66]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 h-4 w-px -translate-y-1/2 bg-[#2F9E66]"
          />

          <motion.div
            style={reduceMotion ? undefined : { x: stripX }}
            className="relative z-10 flex items-center justify-center gap-3 will-change-transform sm:gap-4"
          >
            {communityStrip.map((img, idx) => {
              const dist = Math.abs(idx - 4);
              const scale =
                dist === 0
                  ? 1
                  : dist === 1
                    ? 0.85
                    : dist === 2
                      ? 0.68
                      : dist === 3
                        ? 0.52
                        : 0.36;
              const opacity =
                dist === 0
                  ? 1
                  : dist === 1
                    ? 0.85
                    : dist === 2
                      ? 0.65
                      : dist === 3
                        ? 0.4
                        : 0.2;
              return (
                <div
                  key={`${img.src}-${idx}`}
                  style={{
                    transform: `scale(${scale})`,
                    opacity,
                  }}
                  className="relative h-[190px] w-[170px] shrink-0 overflow-hidden rounded-[6px] bg-white/5 shadow-xl sm:h-[245px] sm:w-[220px]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </motion.div>

          {/* Left & Right edge vignette fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-20 bg-gradient-to-r from-[#0A140F] to-transparent sm:w-32"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-20 bg-gradient-to-l from-[#0A140F] to-transparent sm:w-32"
          />
        </div>

        <BlurReveal
          delay={0.12}
          className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-6 px-5 sm:px-0"
        >
          <p className="text-[16px] leading-[1.6] text-white/80 sm:text-[18px]">
            Wakefield connects with business professionals, architects, and
            builders through trusted relationships, BNI referrals, and{" "}
            {publishedBrandsCount} authorized brand partnerships.
          </p>
          <Image
            src="/images/about/bni-proud-member.png"
            alt="BNI Proud Member"
            width={170}
            height={115}
            className="h-auto w-[150px] sm:w-[170px]"
          />
        </BlurReveal>
      </div>
    </div>
  );
}

function SplitLineReveal({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const inView = useInView(headingRef, { once: false, amount: 0.25 });

  return (
    <motion.h2
      ref={headingRef}
      initial={reduceMotion ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
      animate={
        reduceMotion || inView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 24, filter: "blur(6px)" }
      }
      transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASE }}
      className={className}
    >
      {children}
    </motion.h2>
  );
}

function BlurReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ImageClipReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{
        clipPath: "inset(8% 0 8% 0)",
        opacity: 0.35,
        scale: 1.06,
      }}
      whileInView={{
        clipPath: "inset(0% 0 0% 0)",
        opacity: 1,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
