import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { StickyScaleShowcase } from "@/components/motion/StickyScaleShowcase";

export const metadata: Metadata = {
  title: "About Us | Wakefield Plywoods Impex Pvt. Ltd.",
  description:
    "Learn about Wakefield Plywoods Impex Pvt. Ltd. in Kannur, Kerala — our heritage, craftsmanship and interior and building material categories.",
  alternates: {
    canonical: "/about-us",
  },
};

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
              <h1 className="text-[32px] font-medium leading-[1.1] tracking-[-0.045em] text-ink sm:text-[44px] lg:text-[clamp(48px,5.2vw,76px)]">
                Three Decades of Trusted Plywood Solutions
              </h1>
              <div className="mt-8 max-w-3xl space-y-5 text-[16px] leading-[1.7] text-ink/85 sm:text-[18px]">
                <p>
                  Since 1991, Wakefield has delivered premium materials that enhance the interiors and exteriors of homes. From humble beginnings, we have grown into a supplier of plywood, veneer sheets, doors, ceramic roofing tiles and rain gutters across India.
                </p>
                <p>
                  Based in Valapattanam, Kannur, a renowned centre for plywood manufacturing, Wakefield supplies products worldwide. As an ISO-certified company, we use carefully selected raw materials, skilled craftsmanship and modern machinery to create elegant, durable products with a refined finish for homes and commercial buildings.
                </p>
              </div>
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
