import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ScrollWordReveal } from "@/components/motion/ScrollWordReveal";
import { HairlineDivider } from "@/components/motion/HairlineDivider";
import { StickyScaleShowcase } from "@/components/motion/StickyScaleShowcase";
import { ScrollFloatCard } from "@/components/motion/ScrollFloatCard";

export const metadata: Metadata = {
  title: "About Us | Wakefield Plywoods Impex Pvt. Ltd.",
  description:
    "Learn about Wakefield Plywoods Impex Pvt. Ltd. in Kannur, Kerala — our heritage, vision, mission, values and eight interior and building material categories.",
  alternates: {
    canonical: "/about-us",
  },
};

const missionPoints = [
  "Offer products across essential interior and building material categories.",
  "Build lasting relationships with customers, dealers and business partners.",
  "Provide dependable product information and customer support.",
  "Keep pace with changing interior trends and customer requirements.",
];

const valuesList = [
  "Quality",
  "Trust",
  "Customer Commitment",
  "Product Choice",
  "Continuous Improvement",
];

export default function AboutUsPage() {
  return (
    <>
      {/* Editorial About introduction inspired by Future Label */}
      <section className="overflow-hidden border-b border-border-stone bg-[#f3f0eb]">
        <Container className="pb-16 pt-14 sm:pb-24 sm:pt-20 lg:pb-32 lg:pt-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 text-[13px] text-wakefield-green lg:pt-3">
                <span aria-hidden="true">•</span>
                <span>About</span>
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.12em] text-muted">
                Kannur, Kerala
              </p>
            </div>
            <div className="lg:col-span-10">
              <h1 className="sr-only">About Wakefield</h1>
              <ScrollWordReveal
                text="Wakefield brings trusted materials and thoughtful solutions together for homes and spaces. From foundational plywood to the finishing details, we help every project take shape."
                className="text-[32px] font-medium leading-[1.1] tracking-[-0.045em] text-ink sm:text-[44px] lg:text-[clamp(48px,5.2vw,76px)]"
              />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 items-start gap-4 sm:grid-cols-3 sm:gap-4 lg:mt-28 lg:gap-5">
            {[
              { src: "/images/categories/plywood/plywood-cover.jpg", alt: "Plywood materials for interior projects", position: "sm:mt-0" },
              { src: "/images/categories/laminates/laminates-cover.jpg", alt: "Laminate finishes and surfaces", position: "sm:mt-10 lg:mt-16" },
              { src: "/images/categories/wall-panels/wall-panels-cover.jpg", alt: "Decorative wall panel materials", position: "sm:mt-20 lg:mt-32" },
            ].map((image, index) => (
              <ImageReveal key={image.src} delay={index * 0.14} className={`${image.position} relative aspect-[4/5] overflow-hidden bg-soft-stone`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </ImageReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Sticky Scale-Up Visual Showcase */}
      <StickyScaleShowcase
        imageSrc="/images/hero/interior-hero.jpg"
        imageAlt="Architectural wood cabinetry and interior finishes representing Wakefield material categories"
        eyebrow="WAKEFIELD PLYWOODS IMPEX PVT. LTD."
        heading="Eight Categories. One Trusted Destination."
        ctaLabel="Explore Product Collection"
        ctaHref="/products"
      />

      {/* 4 & 5. Vision & Mission (Scroll Float Cards) */}
      <section className="border-b border-border-stone bg-warm-white">
        <Container className="py-20 sm:py-28 lg:py-32">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <ScrollFloatCard
              initialRotate={-1.5}
              initialY={50}
              className="lg:col-span-5"
            >
              <div className="h-full rounded-[4px] border border-border-stone bg-pure-white p-8 sm:p-10 space-y-5">
                <EyebrowLabel>OUR VISION (DRAFT)</EyebrowLabel>
                <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.015em] leading-[1.15] text-ink">
                  Looking Ahead
                </h2>
                <p className="font-serif text-[22px] sm:text-[26px] leading-[1.38] text-ink">
                  “To become a trusted destination for quality interior and
                  building material solutions by continuously expanding our
                  product range and strengthening customer relationships.”
                </p>
                <p className="text-[12px] text-muted">
                  Draft wording — pending final company approval.
                </p>
              </div>
            </ScrollFloatCard>

            <ScrollFloatCard
              initialRotate={1.5}
              initialY={70}
              className="lg:col-span-7"
            >
              <div className="h-full rounded-[4px] border border-border-stone bg-pure-white p-8 sm:p-10 space-y-6">
                <EyebrowLabel>OUR MISSION (DRAFT)</EyebrowLabel>
                <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.015em] leading-[1.15] text-ink">
                  How We Support Every Project
                </h2>
                <ul className="divide-y divide-border-stone">
                  {missionPoints.map((point, index) => (
                    <li
                      key={point}
                      className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <span className="font-serif text-[22px] leading-none text-wakefield-green pt-0.5">
                        0{index + 1}
                      </span>
                      <span className="text-[16px] leading-[1.6] text-ink/90">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="text-[12px] text-muted">
                  Draft wording — pending final company approval.
                </p>
              </div>
            </ScrollFloatCard>
          </div>
        </Container>
      </section>

      {/* 6. Values */}
      <section className="border-b border-border-stone bg-pure-white">
        <Container className="py-16 sm:py-24 lg:py-28 space-y-10">
          <SectionReveal>
            <SectionHeading
              eyebrow="OUR VALUES (DRAFT)"
              title="Principles That Guide Us"
              description="Draft company values pending final confirmation by Wakefield Plywoods Impex Pvt. Ltd."
            />
          </SectionReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {valuesList.map((value, index) => (
              <SectionReveal
                key={value}
                delay={index * 0.05}
                className="rounded-[4px] border border-border-stone bg-warm-white p-6 space-y-3"
              >
                <HairlineDivider delay={index * 0.05} tone="green" />
                <span className="block pt-1 font-serif text-[24px] text-wakefield-green">
                  0{index + 1}
                </span>
                <h3 className="text-[18px] font-semibold text-ink">{value}</h3>
              </SectionReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Product Range Overview */}
      <section className="bg-warm-white">
        <Container className="py-16 sm:py-24 lg:py-28 space-y-10">
          <SectionReveal>
            <SectionHeading
              eyebrow="PRODUCT RANGE OVERVIEW"
              title="Eight Showroom Categories"
              description="Explore the product categories brought together at Wakefield."
            />
          </SectionReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products/${category.slug}`}
                className="group flex flex-col justify-between rounded-[4px] border border-border-stone bg-pure-white p-5 transition-colors hover:border-wakefield-green"
              >
                <div className="space-y-2">
                  <h3 className="text-[18px] font-semibold text-ink group-hover:text-wakefield-green transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-muted">
                    {category.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center text-[13px] font-semibold text-wakefield-green">
                  {category.ctaLabel} →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. CTA */}
      <CTASection />
    </>
  );
}
