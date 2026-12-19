"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

type WhyWakefieldPillar = {
  number: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

const pillars: WhyWakefieldPillar[] = [
  {
    number: "01",
    label: "Heritage",
    title: "Established Heritage",
    description:
      "A business heritage dating back to 1991, trusted by builders, architects and homeowners across Kannur and Kerala.",
    image: "/images/hero/interior-hero.jpg",
    imageAlt: "Warm architectural wood interior reflecting Wakefield heritage",
  },
  {
    number: "02",
    label: "Variety",
    title: "Product Variety",
    description:
      "Multiple product categories — from calibrated plywood and hardware to wall panels, laminates and flooring — under one roof.",
    image: "/images/categories/plywood/plywood-cover.jpg",
    imageAlt: "Stacked calibrated hardwood plywood sheets",
  },
  {
    number: "03",
    label: "Brands",
    title: "Brand Choice",
    description:
      "Access to selected brands and curated product ranges engineered for durability, precision and modern interiors.",
    image: "/images/categories/hardware/hardware-cover.jpg",
    imageAlt: "Precision architectural furniture hardware and fittings",
  },
  {
    number: "04",
    label: "Support",
    title: "Customer Assistance",
    description:
      "Dedicated showroom guidance in exploring materials, comparing specifications and finding the right fit for every project.",
    image: "/images/categories/wall-panels/wall-panels-cover.jpg",
    imageAlt: "Fluted decorative timber wall panels in a contemporary space",
  },
];

export function WhyWakefieldShowcase() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["25%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(
      pillars.length - 1,
      Math.max(0, Math.floor(latest * pillars.length))
    );
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const scrollToPillar = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY =
      trackTop + (scrollable * (index + 0.15)) / Math.max(1, pillars.length - 0.5);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const active = pillars[activeIndex];

  if (reduceMotion) {
    return (
      <section
        data-why-showcase
        aria-label="Why Choose Wakefield"
        className="bg-deep-forest text-pure-white"
      >
        {pillars.map((pillar) => (
          <div
            key={pillar.number}
            className="relative flex min-h-[75svh] items-end overflow-hidden border-b border-pure-white/15 px-6 py-16 sm:px-10 lg:px-14"
          >
            <Image
              src={pillar.image}
              alt={pillar.imageAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-ink/55" />
            <div className="relative z-10 max-w-3xl space-y-4">
              <span className="font-mono text-[13px] tracking-[0.12em] text-pure-white/75">
                {pillar.number} — {pillar.label.toUpperCase()}
              </span>
              <h2 className="text-[36px] font-medium leading-[1.06] tracking-[-0.03em] sm:text-[52px]">
                {pillar.title}
              </h2>
              <p className="max-w-xl text-[16px] leading-[1.65] text-pure-white/85 sm:text-[18px]">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section data-why-showcase aria-label="Why Choose Wakefield" className="bg-deep-forest text-pure-white">
      {/* Desktop: Full-screen sticky scroll showcase */}
      <div
        ref={trackRef}
        className="relative hidden lg:block"
        style={{ height: `${pillars.length * 100}svh` }}
      >
        <div className="sticky top-0 flex h-svh w-full flex-col justify-between overflow-hidden px-10 py-12 xl:px-14 xl:py-14">
          {/* Full-screen transitioning background images */}
          <AnimatePresence mode="sync">
            <motion.div
              key={active.number}
              initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.055 }}
              animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
              exit={{ clipPath: "inset(100% 0 0 0)", scale: 1.025 }}
              transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
              className="pointer-events-none absolute inset-0 will-change-[clip-path,transform]"
            >
              <Image
                src={active.image}
                alt={active.imageAlt}
                fill
                sizes="100vw"
                priority={activeIndex === 0}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Keep the full-bleed photo while protecting text contrast. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/25 to-ink/35"
          />

          {/* Bottom Content: Animated Title + Description + Progress */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`headline-${active.number}`}
              initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute left-1/2 top-[11svh] z-10 w-full -translate-x-1/2 text-center"
            >
              <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.15em] text-pure-white/80 sm:text-[12px]">
                Why Choose Us
              </p>
              <h2 className="text-[clamp(76px,16vw,240px)] font-medium leading-[0.82] tracking-[-0.075em] text-pure-white">
                {active.label}
              </h2>
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 mt-auto grid grid-cols-12 items-end gap-8 pb-4">
            <div className="col-span-8 col-start-3 xl:col-span-7 xl:col-start-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.number}
                  initial={{ opacity: 0, y: 32, filter: "blur(7px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(5px)" }}
                  transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-3"
                >
                  <h3 className="text-[21px] font-medium leading-[1.08] tracking-[-0.025em] text-pure-white sm:text-[25px] xl:text-[30px]">
                    {active.title}
                  </h3>
                  <p className="max-w-3xl text-[15px] leading-[1.5] text-pure-white/90 sm:text-[17px] xl:text-[19px]">
                    {active.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="col-span-2 col-start-11 flex flex-col items-end gap-3">
              <div className="w-full max-w-[210px]">
                <button
                  type="button"
                  onClick={() => scrollToPillar((activeIndex + 1) % pillars.length)}
                  aria-label={`Explore next: ${pillars[(activeIndex + 1) % pillars.length].label}`}
                  className="group relative block aspect-[1.42/1] w-full overflow-hidden border border-pure-white/70 text-left"
                >
                  <Image
                    src={pillars[(activeIndex + 1) % pillars.length].image}
                    alt=""
                    fill
                    sizes="210px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-ink/25 transition-colors group-hover:bg-ink/10" />
                  <span className="absolute inset-x-3 bottom-3 flex items-center justify-between text-[13px] font-medium text-white">
                    <span>{pillars[(activeIndex + 1) % pillars.length].label}</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </button>
                <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-pure-white/70">
                  <span>Scroll to explore</span>
                  <span>{active.number}/0{pillars.length}</span>
                </div>
                <div className="mt-2 h-px w-full overflow-hidden bg-pure-white/25">
                  <motion.div style={{ width: progressWidth }} className="h-full bg-pure-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Full-bleed stacked cards */}
      <div className="lg:hidden">
        {pillars.map((pillar) => (
          <div
            key={pillar.number}
            className="relative flex min-h-[72svh] flex-col justify-between overflow-hidden border-b border-pure-white/15 px-5 py-10 sm:px-8 sm:py-14"
          >
            <Image
              src={pillar.image}
              alt={pillar.imageAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/40 to-ink/50"
            />
            <div className="relative z-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-pure-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-pale-sage" aria-hidden="true" />
              <span>Why Choose Wakefield — {pillar.number}</span>
            </div>
            <div className="relative z-10 space-y-3 pt-24">
              <h2 className="text-[32px] font-medium leading-[1.06] tracking-[-0.03em] sm:text-[44px]">
                {pillar.title}
              </h2>
              <p className="max-w-lg text-[15px] leading-[1.6] text-pure-white/85 sm:text-[17px]">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
