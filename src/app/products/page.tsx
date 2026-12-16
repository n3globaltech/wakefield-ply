import { Suspense } from "react";
import type { Metadata } from "next";
import { categories } from "@/data/categories";
import { getFeaturedProducts, getPublishedProducts } from "@/data/products";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { CategoryCard } from "@/components/products/CategoryCard";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductsCatalogueExplorer } from "@/components/products/ProductsCatalogueExplorer";

export const metadata: Metadata = {
  title: "Products | Plywood, Hardware, Laminates & Interior Materials",
  description:
    "Explore Wakefield's eight product categories: Plywood, Hardware, Wall Panels, WPC & PVC, Floorings, Laminates, Kitchen Accessories and Door Fittings.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  const allProducts = getPublishedProducts();
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <PageHero
        eyebrow="PRODUCT CATALOGUE"
        title="Explore Our Product Collection"
        description="From essential plywood materials to decorative finishes and functional hardware, explore our collection of products for residential, commercial and interior applications."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products" },
        ]}
      />

      {/* Eight Category Cards */}
      <section className="border-b border-border-stone bg-pure-white">
        <Container className="py-14 sm:py-20 lg:py-24">
          <SectionHeading
            eyebrow="EIGHT CATEGORIES"
            title="Browse by Category"
            description="Select a category to inspect available product ranges, subcategories and enquiry options."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </Container>
      </section>

      {/* Search & Category Filter Catalogue Explorer */}
      <section className="border-b border-border-stone bg-warm-white">
        <Container className="py-14 sm:py-20 lg:py-24 space-y-10">
          <SectionHeading
            eyebrow="CATALOGUE SEARCH & FILTER"
            title="Find Supplied Product Lines"
            description="Filter by category or search product names, subcategories and catalogue references."
          />

          <Suspense
            fallback={
              <div className="rounded-[4px] border border-border-stone bg-pure-white p-8 text-[15px] text-muted">
                Loading product catalogue explorer...
              </div>
            }
          >
            <ProductsCatalogueExplorer products={allProducts} />
          </Suspense>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="bg-pure-white">
        <Container className="py-14 sm:py-20 lg:py-24 space-y-10">
          <SectionHeading
            eyebrow="FEATURED SELECTION"
            title="Featured Products"
            description="Selected product lines from the supplied catalogue. Contact our team for verified specifications and showroom availability."
          />

          <ProductGrid products={featuredProducts} columns={3} />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
