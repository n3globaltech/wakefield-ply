import type { Metadata } from "next";
import { brands } from "@/data/brands";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { BrandCard } from "@/components/brands/BrandCard";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";

export const metadata: Metadata = {
  title: "Our Brands | Wakefield Plywoods Impex Pvt. Ltd.",
  description:
    "Explore selected brands and product ranges available through Wakefield across furniture hardware, kitchen accessories and door fittings.",
  alternates: {
    canonical: "/brands",
  },
};

export default function BrandsPage() {
  return (
    <>
      <PageHero
        eyebrow="BRAND PORTFOLIO"
        title="Our Brands"
        description="At Wakefield, we bring together selected brands and product ranges to offer customers more choices for their interior and furnishing requirements. Explore the brands associated with our product collection."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Brands" },
        ]}
      />

      <section className="border-b border-border-stone bg-pure-white">
        <Container className="py-14 sm:py-20 lg:py-24 space-y-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {brands.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </div>

          <div className="rounded-[4px] border border-border-stone bg-warm-white p-6 sm:p-8 space-y-3">
            <EyebrowLabel>PRE-PUBLICATION VERIFICATION NOTE</EyebrowLabel>
            <p className="max-w-3xl text-[14px] leading-[1.65] text-muted">
              Brand names and logo references shown here were supplied by
              Wakefield. Current associations, approved artwork and available
              product ranges should be confirmed with the team.
            </p>
          </div>
        </Container>
      </section>

      <CTASection
        heading="Looking for a Specific Brand or Product Line?"
        description="Tell our showroom team what your project requires and we will confirm current availability and options."
      />
    </>
  );
}
