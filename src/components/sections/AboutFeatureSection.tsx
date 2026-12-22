"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { brands } from "@/data/brands";
import { Container } from "@/components/ui/Container";
import { ScrollWordReveal } from "@/components/motion/ScrollWordReveal";
import { SectionReveal } from "@/components/motion/SectionReveal";

const brandWall = [
  {
    id: "wakefield",
    name: "Wakefield",
    logo: "/logos/wakefield-logo.png",
    image: "/images/categories/plywood/plywood-cover.jpg",
    href: "/",
  },
  ...brands
    .filter((brand) => brand.published)
    .map((brand) => ({
      id: brand.id,
      name: brand.name,
      logo: brand.logo ?? "/logos/brands/brand-placeholder.svg",
      image:
        brand.id === "brand-hettich"
          ? "/images/brands/hettich-drawer-organizer.webp"
          : brand.name.toLowerCase().includes("ozone")
            ? "/images/brands/ozone-smart-lock.webp"
          : brand.name.toLowerCase().includes("dorset")
            ? "/images/brands/dorset-door-hardware.webp"
          : "/images/categories/hardware/hardware-cover.jpg",
      href: `/brands/${brand.slug}`,
    })),
];

const galleryPanels = [
  {
    src: "/images/craftsmanship/curved-veneer.webp",
    alt: "Curved wood veneer sheets showing their natural grain",
  },
  {
    src: "/images/craftsmanship/scandinavian-dining-nook.webp",
    alt: "Scandinavian dining nook with sculpted wall panels, oak furniture and blossoms",
  },
  {
    src: "/images/craftsmanship/wakefield-craftsmanship.webp",
    alt: "Wakefield craftsmanship and interior materials",
  },
];

function DotLabel({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.02em] text-muted">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-wakefield-green"
      />
      <span>{children}</span>
    </span>
  );
}

export function AboutFeatureSection() {
  const storyImageRevealOrder = [0, 2, 3, 1];
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const storyImageRef = useRef<HTMLDivElement | null>(null);
  const storyImageInView = useInView(storyImageRef, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();
  const [storyImageLoaded, setStoryImageLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start 0.92", "start 0.22"],
  });

  const panelTransforms = [
    {
      y: useTransform(scrollYProgress, [0, 0.8], [170, 0]),
      opacity: useTransform(scrollYProgress, [0, 0.55], [0.25, 1]),
    },
    {
      y: useTransform(scrollYProgress, [0, 0.8], [290, 0]),
      opacity: useTransform(scrollYProgress, [0, 0.55], [0.15, 1]),
    },
    {
      y: useTransform(scrollYProgress, [0, 0.8], [390, 0]),
      opacity: useTransform(scrollYProgress, [0, 0.55], [0.1, 1]),
    },
  ];

  return (
    <motion.div
      id="about-wakefield"
      className="relative z-20 bg-pure-white"
    >
      {/* Section 3 — Editorial Intro + three images settling into a staggered row */}
      <section aria-label="Our Craftsmanship" className="pb-0 sm:pb-28 lg:pb-36">
        <div className="w-full px-5 pt-20 pb-14 sm:px-8 sm:pt-28 sm:pb-20 lg:px-10 lg:pt-32 lg:pb-24">
          <div className="relative mx-auto w-full md:w-[88%] lg:w-[88%]">
            <div className="mb-4 md:mb-0 md:absolute md:left-0 md:top-3">
              <DotLabel>Our Craftsmanship</DotLabel>
            </div>
            <ScrollWordReveal
              text="We select quality raw materials and combine skilled craftsmanship with modern machinery to create durable plywood and interior solutions. Every finish is designed to bring precision, elegance and lasting performance to residential and commercial spaces."
              className="text-[28px] font-semibold leading-[1.18] tracking-[-0.03em] text-ink sm:text-[40px] lg:text-[50px] md:indent-[26%]"
            />
            <div className="mt-7 sm:mt-9">
              <Link
                href="/products"
                className="group relative inline-flex min-h-[44px] items-center gap-2.5 text-[20px] font-medium tracking-[-0.02em] text-wakefield-green sm:text-[22px]"
              >
                <span>Explore Products</span>
                <ArrowUpRight
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 right-0 h-px origin-left scale-x-0 bg-wakefield-green transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </Link>
            </div>
          </div>
        </div>

        <div
          ref={galleryRef}
          className="mx-auto w-full px-4 sm:px-6 lg:px-0"
        >
          <div className="relative isolate grid grid-cols-1 items-start gap-4 md:grid-cols-3 md:gap-4 lg:gap-5">
            {galleryPanels.map((panel, index) => (
              <motion.div
                key={panel.src}
                style={reduceMotion ? undefined : panelTransforms[index]}
                className={`sticky h-[min(65svh,520px)] overflow-hidden bg-soft-stone max-md:transform-none! max-md:opacity-100! md:relative md:top-auto md:h-[520px] md:z-auto lg:h-[78vh] lg:max-h-[820px] ${index === 0 ? "top-[72px] z-10" : index === 1 ? "top-[84px] z-20" : "top-[96px] z-30"} ${reduceMotion ? "" : "md:will-change-transform"}`}
              >
                <Image
                  src={panel.src}
                  alt={panel.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Approved brand marks */}
      <section aria-label="Wakefield brands" className="py-8 sm:py-20 lg:py-24">
        <Container>
          <div className="mb-8">
            <DotLabel>Our Brands</DotLabel>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
            {brandWall.map((brand, index) => (
              <SectionReveal key={brand.id} delay={index * 0.06} yOffset={16}>
                <Link
                  href={brand.href}
                  aria-label={`Explore ${brand.name}`}
                  className={`group relative flex aspect-square items-center justify-center overflow-hidden border border-ink/70 transition-colors hover:border-wakefield-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wakefield-green ${brand.id === "brand-hettich" ? "p-5 sm:p-6" : "p-8 sm:p-10"}`}
                >
                  <Image
                    src={brand.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="scale-105 object-cover opacity-0 transition duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-ink/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    width={brand.id === "brand-hettich" ? 1000 : 220}
                    height={brand.id === "brand-hettich" ? 300 : 90}
                    unoptimized
                    className={`relative z-10 max-w-full object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert group-focus-visible:brightness-0 group-focus-visible:invert ${brand.id === "brand-hettich" ? "h-auto w-[170px] sm:w-[190px]" : "h-auto w-auto max-h-14 sm:max-h-16"}`}
                  />
                </Link>
              </SectionReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 4B — Editorial Scroll Word Reveal + Sticky Portrait Image */}
      <section aria-label="About Wakefield Story" className="pt-20 pb-6 sm:py-28 lg:py-36">
        <Container>
          <div className="mb-8">
            <DotLabel>About us</DotLabel>
          </div>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-10 lg:col-span-7">
              <ScrollWordReveal
                text="Wakefield bridges trusted manufacturers and discerning builders, bringing calibrated plywood, precision hardware, decorative wall panels, laminates and interior surfaces together for residential and commercial spaces across Kerala."
                className="text-[32px] font-semibold leading-[1.12] tracking-[-0.035em] text-ink sm:text-[44px] lg:text-[54px] sm:indent-[18%]"
              />
              <div>
                <Link
                  href="/about-us"
                  className="inline-flex min-h-11 items-center border-b border-wakefield-green/40 text-[15px] font-medium text-wakefield-green transition-colors hover:border-wakefield-green"
                >
                  Discover More <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div ref={storyImageRef} className="relative aspect-[3/4] w-full overflow-hidden">
                <motion.div
                  initial={reduceMotion ? false : { scale: 1.08 }}
                  animate={storyImageLoaded && storyImageInView ? { scale: 1 } : undefined}
                  transition={{ duration: reduceMotion ? 0 : 1.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {storyImageInView && (
                    <Image
                      src="/images/categories/laminates/laminates-cover.jpg"
                      alt="Architectural decorative laminate and timber surface finishes at Wakefield"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                      onLoad={() => setStoryImageLoaded(true)}
                    />
                  )}
                </motion.div>
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-4">
                  {Array.from({ length: 4 }, (_, column) => {
                    const revealed = storyImageLoaded && storyImageInView;
                    const revealRank = storyImageRevealOrder.indexOf(column);

                    return (
                      <motion.span
                        key={column}
                        initial={reduceMotion ? { scaleY: 0 } : { scaleY: 1 }}
                        animate={revealed ? { scaleY: 0 } : { scaleY: reduceMotion ? 0 : 1 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.82 + (revealRank % 2) * 0.2,
                          delay: reduceMotion ? 0 : revealRank * 0.22,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ transformOrigin: "top" }}
                        className="block h-full w-full bg-warm-white"
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </motion.div>
  );
}
