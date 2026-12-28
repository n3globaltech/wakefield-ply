import type { Metadata } from "next";
import { getFeaturedProducts } from "@/data/products";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { HomeHero } from "@/components/sections/HomeHero";
import { LandingPreloader } from "@/components/motion/LandingPreloader";
import { CategoryAboutTransition } from "@/components/sections/CategoryAboutTransition";
import { WhyWakefieldShowcase } from "@/components/sections/WhyWakefieldShowcase";
import { FounderMessage } from "@/components/sections/FounderMessage";
import { VideoHighlights } from "@/components/sections/VideoHighlights";
import { OurClientsSection } from "@/components/sections/OurClientsSection";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductCollectionHeading } from "@/components/products/ProductCollectionHeading";
import { BrandWallSection } from "@/components/sections/AboutFeatureSection";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Plywood, Hardware & Interior Materials — Kannur`,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 6);

  return (
    <div className="bg-pure-white">
      <LandingPreloader />
      {/* Section 1 — Full-Viewport Hero (Screenshot 1) */}
      <HomeHero />

      {/* The category cards settle before the About panel enters. */}
      <CategoryAboutTransition />

      {/* Section 5 — Featured Products */}
      <section className="bg-pure-white border-b border-border-stone">
        <Container className="pt-8 pb-20 sm:py-28 lg:py-32">
          <SectionReveal>
            <ProductCollectionHeading />
          </SectionReveal>

          <SectionReveal delay={0.1} className="mt-6">
            <ProductGrid products={featuredProducts} columns={3} fullWidth hideAfterOnMobile={4} />
          </SectionReveal>
        </Container>
      </section>

      <BrandWallSection />

      {/* Section 6 — Why Wakefield Full-Screen Scroll Showcase */}
      <WhyWakefieldShowcase />

      <FounderMessage />

      <VideoHighlights />

      <OurClientsSection />

    </div>
  );
}
