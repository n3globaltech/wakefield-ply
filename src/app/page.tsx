import type { Metadata } from "next";
import { getFeaturedProducts } from "@/data/products";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { HairlineDivider } from "@/components/motion/HairlineDivider";
import { HomeHero } from "@/components/sections/HomeHero";
import { LandingPreloader } from "@/components/motion/LandingPreloader";
import { CategoryAboutTransition } from "@/components/sections/CategoryAboutTransition";
import { CTASection } from "@/components/sections/CTASection";
import { ProductGrid } from "@/components/products/ProductGrid";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Plywood, Hardware & Interior Materials — Kannur`,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const whyWakefieldPoints = [
  {
    number: "01",
    title: "Established Heritage",
    description: "A business heritage dating back to 1991.",
  },
  {
    number: "02",
    title: "Product Variety",
    description:
      "Multiple product categories for interior and building requirements.",
  },
  {
    number: "03",
    title: "Brand Choice",
    description: "Access to selected brands and product ranges.",
  },
  {
    number: "04",
    title: "Customer Assistance",
    description:
      "Support in exploring products and understanding available options.",
  },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <LandingPreloader />
      {/* Section 1 — Full-Viewport Hero (Screenshot 1) */}
      <HomeHero />

      {/* The category cards settle before the About panel enters. */}
      <CategoryAboutTransition />

      {/* Section 5 — Featured Products */}
      <section className="bg-pure-white border-b border-border-stone">
        <Container className="py-20 sm:py-28 lg:py-32">
          <div className="space-y-8">
            <SectionReveal>
              <SectionHeading
                eyebrow="CURATED SELECTION"
                title="Featured Products"
                description="Explore selected products from our range. Contact our team for product details, specifications and availability."
                action={
                  <Button href="/products" variant="link" withArrow>
                    Browse Full Catalogue
                  </Button>
                }
              />
            </SectionReveal>

            <HairlineDivider />
          </div>

          <SectionReveal delay={0.1} className="mt-12">
            <ProductGrid products={featuredProducts} columns={3} />
          </SectionReveal>
        </Container>
      </section>

      {/* Section 6 — Why Wakefield */}
      <section className="bg-warm-white">
        <Container className="py-20 sm:py-28 lg:py-32">
          <SectionReveal>
            <SectionHeading
              eyebrow="THE WAKEFIELD APPROACH"
              title="Why Choose Wakefield?"
            />
          </SectionReveal>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyWakefieldPoints.map((point, index) => (
              <SectionReveal
                key={point.number}
                delay={index * 0.08}
                className="space-y-4"
              >
                <HairlineDivider delay={index * 0.08} tone="green" />
                <span className="block pt-2 font-serif text-[36px] leading-none text-wakefield-green">
                  {point.number}
                </span>
                <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-ink">
                  {point.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-muted">
                  {point.description}
                </p>
              </SectionReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 7 — Enquiry CTA */}
      <CTASection />
    </>
  );
}
