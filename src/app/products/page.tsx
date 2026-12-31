import { CTASection } from "@/components/sections/CTASection";
import { Suspense } from "react";
import type { Metadata } from "next";
import { getPublishedProducts } from "@/data/products";
import { ProductsCatalogueExplorer } from "@/components/products/ProductsCatalogueExplorer";

export const metadata: Metadata = {
  title: "Products | Plywood, Hardware, Laminates & Interior Materials",
  description: "Explore Wakefield's product categories, including plywood, hardware, wall panels, floorings and laminates.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <section className="min-h-[70vh] bg-warm-white text-ink">
      <Suspense fallback={<p className="px-5 py-8">Loading products…</p>}>
        <ProductsCatalogueExplorer products={getPublishedProducts()} />
      </Suspense>
      <CTASection />
    </section>
  );
}
