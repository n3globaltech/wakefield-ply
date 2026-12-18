import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brands, getBrandBySlug } from "@/data/brands";
import { getCategoryBySlug } from "@/data/categories";
import { getProductsByBrand } from "@/data/products";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CTASection } from "@/components/sections/CTASection";

export function generateStaticParams() {
  return brands
    .filter((b) => b.published)
    .map((brand) => ({
      slug: brand.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return {
      title: "Brand Not Found",
    };
  }

  return {
    title: `${brand.name} | Our Brands — Wakefield`,
    description: brand.description,
    alternates: {
      canonical: `/brands/${brand.slug}`,
    },
  };
}

export default async function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const brandProducts = getProductsByBrand(brand.slug);
  const associatedCategories = brand.categories
    .map((catSlug) => getCategoryBySlug(catSlug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <>
      <section className="border-b border-border-stone bg-warm-white">
        <Container className="py-12 sm:py-16 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Our Brands", href: "/brands" },
              { label: brand.name },
            ]}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-5">
              <EyebrowLabel>BRAND COLLECTION</EyebrowLabel>

              {brand.logo && (
                <div className="py-1">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    width={180}
                    height={50}
                    unoptimized
                    className="h-12 w-auto object-contain"
                  />
                </div>
              )}

              <h1 className="text-[34px] sm:text-[46px] lg:text-[54px] font-semibold tracking-[-0.025em] leading-[1.06] text-ink">
                {brand.name}
              </h1>

              <p className="max-w-2xl text-[16px] sm:text-[18px] leading-[1.6] text-muted">
                {brand.description}
              </p>

              {brand.verificationNote && (
                <p className="max-w-2xl rounded-[4px] border border-border-stone bg-pure-white p-4 text-[13px] leading-[1.6] text-muted">
                  {brand.verificationNote}
                </p>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  href={`/request-a-quote?brand=${encodeURIComponent(
                    brand.name
                  )}`}
                  variant="primary"
                  size="lg"
                  withArrow
                >
                  Enquire About {brand.name}
                </Button>
                <Button href="/brands" variant="outline" size="lg">
                  All Brands
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-[4px] border border-border-stone bg-pure-white p-6 space-y-4">
              <EyebrowLabel>ASSOCIATED CATEGORIES</EyebrowLabel>
              <ul className="space-y-2.5">
                {associatedCategories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/products/${cat.slug}`}
                      className="flex min-h-[42px] items-center justify-between rounded-[3px] border border-border-stone px-3.5 text-[14px] font-semibold text-ink transition-colors hover:border-wakefield-green hover:text-wakefield-green"
                    >
                      <span>{cat.name}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-pure-white">
        <Container className="py-14 sm:py-20 lg:py-24 space-y-10">
          <SectionHeading
            eyebrow="SUPPLIED PRODUCT LINES"
            title={`${brand.name} Catalogue Lines`}
            description={`Showing ${brandProducts.length} supplied ${brand.name} product lines across ${associatedCategories
              .map((c) => c.name)
              .join(", ")}.`}
          />

          <ProductGrid products={brandProducts} columns={3} fullWidth />
        </Container>
      </section>

      <CTASection
        heading={`Enquire About ${brand.name} Products`}
        description="Contact Wakefield for current product availability, finishes and project quotation support."
        primaryHref={`/request-a-quote?brand=${encodeURIComponent(brand.name)}`}
      />
    </>
  );
}
