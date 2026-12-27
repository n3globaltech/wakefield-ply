import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { CTASection } from "@/components/sections/CTASection";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { SectionReveal } from "@/components/motion/SectionReveal";

export const metadata: Metadata = {
  title: "About Us | Wakefield Plywoods Impex Pvt. Ltd.",
  description:
    "Learn about Wakefield Plywoods Impex Pvt. Ltd. in Kannur, Kerala, and our work supplying plywood and interior materials since 1991.",
  alternates: { canonical: "/about-us" },
};

export default function AboutUsPage() {
  return (
    <>
      <section className="relative flex min-h-svh items-center overflow-hidden bg-deep-forest text-white">
        <Image
          src="/images/hero/interior-hero.jpg"
          alt="Architectural interior with natural wood finishes"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 w-full px-6 pt-24 pb-28 sm:px-12 lg:ml-[50%] lg:w-[50%] lg:px-8 lg:pt-16">
          <p className="text-[16px] font-medium tracking-[-0.02em]">Wakefield Plywoods</p>
          <h1 className="mt-1 text-[clamp(48px,7vw,100px)] font-medium leading-[0.98] tracking-[-0.06em]">About Us</h1>
          <p className="mt-10 max-w-[440px] text-[17px] leading-[1.55] sm:mt-16 sm:text-[19px]">
            Since 1991, Wakefield has supplied plywood and interior materials for homes and commercial spaces, from our base in Valapattanam, Kannur.
          </p>
        </div>
        <a
          href="#our-story"
          aria-label="Scroll to our story"
          className="absolute bottom-7 left-1/2 z-10 flex h-9 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-white/70 text-white"
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </section>

      <section id="our-story" className="scroll-mt-16 bg-[#f8f9f7] px-6 py-16 sm:px-12 sm:py-24 lg:py-32">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-[10vw]">
          <ImageReveal className="relative aspect-[0.92/1] w-full max-w-[560px] overflow-hidden bg-soft-stone">
            <Image
              src="/images/categories/laminates/laminates-cover.jpg"
              alt="Decorative laminate and timber surfaces"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>
          <div className="flex h-full flex-col items-start">
            <SectionReveal>
              <p className="text-[13px] font-medium text-wakefield-green">• &nbsp;Our story</p>
              <h2 className="mt-4 text-[32px] font-medium leading-[1.1] tracking-[-0.045em] sm:text-[44px]">
                Three Decades of Trusted Plywood Solutions
              </h2>
              <div className="mt-6 space-y-5 text-[17px] leading-[1.6] text-ink/85 sm:text-[19px]">
                <p>
                  From humble beginnings in 1991, Wakefield has grown into a supplier of plywood, veneer sheets, doors, ceramic roofing tiles and rain gutters across India.
                </p>
                <p>
                  Based in Valapattanam, Kannur, we select quality raw materials and combine skilled craftsmanship with modern machinery. Our products reach customers worldwide, bringing lasting finishes to residential and commercial spaces.
                </p>
              </div>
              <Link href="/products" className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-wakefield-green hover:underline underline-offset-4">
                Explore our products <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </SectionReveal>
            <div className="mt-10 w-full lg:mt-auto lg:pt-12">
              <p className="text-[15px] text-wakefield-green">• &nbsp;Our brands</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                {brands.filter((brand) => brand.published).map((brand) => (
                  <Link key={brand.slug} href={`/brands/${brand.slug}`} className="text-[18px] font-bold tracking-[-0.04em] text-ink hover:text-wakefield-green">
                    {brand.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="complete-interior-solution-heading"
        className="border-t border-border-stone bg-warm-white px-6 py-16 text-ink sm:px-12 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionReveal>
              <p className="text-[13px] font-medium text-wakefield-green">
                • &nbsp;Complete Interior Solution
              </p>
              <h2
                id="complete-interior-solution-heading"
                className="mt-4 text-[32px] font-medium leading-[1.08] tracking-[-0.045em] sm:text-[46px]"
              >
                Everything Your Interior Needs. All in One Place.
              </h2>
              <p className="mt-6 max-w-xl text-[17px] leading-[1.65] text-ink/85 sm:text-[18px]">
                Wakefield Ply specializes in premium-quality plywood and allied interior products. With a focus on quality, innovation, and reliable service, we provide comprehensive solutions for the construction and interior design industries.
              </p>
            </SectionReveal>

            <ImageReveal delay={0.08} className="relative mt-10 aspect-[16/10] w-full overflow-hidden bg-soft-stone">
              <Image
                src="/images/craftsmanship/scandinavian-dining-nook.webp"
                alt="Complete warm timber interior crafted with Wakefield plywood and finishes"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <SectionReveal delay={0.1}>
              <div className="border-t border-ink/15 bg-pure-white p-6 sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-wakefield-green">
                  01 · Mission
                </p>
                <p className="mt-3 text-[17px] leading-[1.65] text-ink/90 sm:text-[18px]">
                  To provide superior solutions that enhance living and working spaces while maintaining the highest standards of quality, service, and environmental responsibility.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.16}>
              <div className="border-t border-ink/15 bg-pure-white p-6 sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-wakefield-green">
                  02 · Vision
                </p>
                <p className="mt-3 text-[17px] leading-[1.65] text-ink/90 sm:text-[18px]">
                  To be India&rsquo;s most trusted brand in premium wood products, setting benchmarks for quality, innovation, and sustainability.
                </p>
              </div>
            </SectionReveal>

            <ImageReveal delay={0.2} className="relative aspect-[16/10] w-full overflow-hidden bg-soft-stone">
              <Image
                src="/images/categories/plywood/plywood-showcase-desktop.webp"
                alt="Wakefield calibrated plywood, marine sheets and architectural veneer showroom"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>
        </div>
      </section>

      <section className="bg-deep-forest px-6 py-14 text-pure-white sm:px-12 sm:py-20 lg:py-24" aria-labelledby="bni-membership-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-12 lg:grid-cols-[1fr_auto]">
          <SectionReveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/65">Our community</p>
            <h2 id="bni-membership-heading" className="mt-3 text-[clamp(34px,5vw,64px)] font-medium leading-[0.98] tracking-[-0.055em]">
              Proud BNI member
            </h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-[1.65] text-white/85 sm:text-[18px]">
              Wakefield is proud to be part of BNI, connecting with a community of business professionals through trusted relationships, referrals and collaboration.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.12} className="flex justify-start lg:justify-end">
            <Image
              src="/images/about/bni-proud-member.png"
              alt="BNI Proud Member"
              width={176}
              height={119}
              className="h-auto w-[176px] sm:w-[220px]"
            />
          </SectionReveal>
        </div>
      </section>

      <section className="bg-[#f8f9f7] pb-16 sm:pb-24">
        <div className="mb-6 flex items-end justify-between gap-4 px-6 sm:mb-8 sm:px-12">
          <h2 className="text-[30px] font-medium tracking-[-0.045em] sm:text-[44px]">Materials we supply</h2>
          <Link href="/products" className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-wakefield-green hover:underline underline-offset-4 sm:text-[15px]">
            All products <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 px-3 sm:grid-cols-4 sm:gap-x-5 sm:px-12">
          {categories.map((category, index) => (
            <Link key={category.slug} href={`/products/${category.slug}`} className="group block min-w-0">
              <ImageReveal delay={(index % 4) * 0.06} className="relative aspect-[4/5] overflow-hidden bg-soft-stone">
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
              </ImageReveal>
              <span className="mt-2 flex items-center justify-between gap-2 text-[14px] font-medium">
                {category.name} <ArrowUpRight className="h-4 w-4 shrink-0 text-wakefield-green" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
