import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileDown } from "lucide-react";
import { getCategoryBySlug } from "@/data/categories";
import { getBrandBySlug } from "@/data/brands";
import {
  getProductBySlug,
  getPublishedProducts,
  getRelatedProducts,
} from "@/data/products";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { ProductGrid } from "@/components/products/ProductGrid";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export function generateStaticParams() {
  return getPublishedProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  const category = getCategoryBySlug(product.categorySlug);

  return {
    title: `${product.name}${category ? ` | ${category.name}` : ""}`,
    description: product.shortDescription,
    alternates: {
      canonical: `/product/${product.slug}`,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.categorySlug);
  const brand = product.brandSlug ? getBrandBySlug(product.brandSlug) : undefined;
  const relatedProducts = getRelatedProducts(product);

  const quoteHref = `/request-a-quote?category=${encodeURIComponent(
    category?.name || ""
  )}&product=${encodeURIComponent(product.name)}&slug=${encodeURIComponent(
    product.slug
  )}${brand ? `&brand=${encodeURIComponent(brand.name)}` : ""}`;

  return (
    <>
      {/* Top Section */}
      <section className="border-b border-border-stone bg-warm-white">
        <Container className="py-10 sm:py-14 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              ...(category
                ? [{ label: category.name, href: `/products/${category.slug}` }]
                : []),
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: Gallery */}
            <div className="lg:col-span-6">
              <ProductGallery
                images={product.images}
                productName={product.name}
                imageAlt={product.imageAlt}
                isPlaceholder={product.imageIsPlaceholder}
              />
            </div>

            {/* Right: Product Overview & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  {category && (
                    <Link
                      href={`/products/${category.slug}`}
                      className="rounded-[2px] bg-pale-sage/65 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.11em] text-deep-forest hover:bg-pale-sage"
                    >
                      {category.name}
                    </Link>
                  )}
                  {product.subcategory && (
                    <span className="rounded-[2px] border border-border-stone bg-pure-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                      {product.subcategory}
                    </span>
                  )}
                </div>

                <h1 className="text-[32px] sm:text-[40px] lg:text-[48px] font-semibold tracking-[-0.025em] leading-[1.08] text-ink">
                  {product.name}
                </h1>

                {brand && (
                  <p className="text-[14px] text-muted">
                    Brand:{" "}
                    <Link
                      href={`/brands/${brand.slug}`}
                      className="font-semibold text-wakefield-green hover:underline"
                    >
                      {brand.name}
                    </Link>{" "}
                    <span className="text-[12px]">
                      (Relationship &amp; availability pending confirmation)
                    </span>
                  </p>
                )}

                <p className="text-[16px] sm:text-[18px] leading-[1.6] text-muted">
                  {product.shortDescription}
                </p>

                {product.description && (
                  <p className="text-[15px] leading-[1.65] text-ink/85">
                    {product.description}
                  </p>
                )}

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                  <Button
                    href="#product-enquiry"
                    variant="primary"
                    size="lg"
                    withArrow
                  >
                    Enquire Now
                  </Button>
                  <Button href={quoteHref} variant="outline" size="lg">
                    Open Full Quote Form
                  </Button>
                </div>
              </div>

              {/* Specifications summary if available */}
              <div className="space-y-3 pt-4 border-t border-border-stone">
                <EyebrowLabel>SUPPLIED DETAILS</EyebrowLabel>
                <ProductSpecifications
                  specifications={product.specifications}
                  verificationNote={
                    product.verificationNote ||
                    (product.verificationStatus === "supplied-pending-confirmation"
                      ? "[CONFIRM] Detailed dimensions, finishes, SKU codes and technical datasheets are subject to verification with Wakefield prior to order confirmation."
                      : undefined)
                  }
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Optional Features / Finishes / Downloads (only rendered when supplied) */}
      {((product.features && product.features.length > 0) ||
        (product.finishes && product.finishes.length > 0) ||
        (product.downloads && product.downloads.length > 0)) && (
        <section className="border-b border-border-stone bg-pure-white">
          <Container className="py-12 sm:py-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {product.features && product.features.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-[18px] font-semibold text-ink">
                    Key Highlights
                  </h2>
                  <ul className="space-y-2 text-[15px] text-muted">
                    {product.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-wakefield-green"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.finishes && product.finishes.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-[18px] font-semibold text-ink">
                    Available Finishes / Sizes
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {product.finishes.map((finish) => (
                      <span
                        key={finish}
                        className="rounded-[2px] border border-border-stone bg-warm-white px-3 py-1 text-[13px] font-medium text-ink"
                      >
                        {finish}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {product.downloads && product.downloads.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-[18px] font-semibold text-ink">
                    Downloads &amp; Brochures
                  </h2>
                  <ul className="space-y-2">
                    {product.downloads.map((doc) => (
                      <li key={doc.title}>
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[14px] font-semibold text-wakefield-green hover:underline"
                        >
                          <FileDown className="h-4 w-4" aria-hidden="true" />
                          <span>{doc.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* Product-Specific Enquiry Section */}
      <section
        id="product-enquiry"
        className="border-b border-border-stone bg-pure-white scroll-mt-24"
      >
        <Container size="narrow" className="py-14 sm:py-20">
          <EnquiryForm
            productId={product.id}
            productSlug={product.slug}
            productName={product.name}
            categoryName={category?.name || product.categorySlug}
            brandName={brand?.name}
          />
        </Container>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-warm-white">
          <Container className="py-14 sm:py-20 lg:py-24 space-y-10">
            <SectionHeading
              eyebrow="EXPLORE SIMILAR OPTIONS"
              title="Related Products"
              action={
                category ? (
                  <Button
                    href={`/products/${category.slug}`}
                    variant="link"
                    withArrow
                  >
                    View All {category.name}
                  </Button>
                ) : undefined
              }
            />
            <ProductGrid products={relatedProducts} columns={3} />
          </Container>
        </section>
      )}
    </>
  );
}
