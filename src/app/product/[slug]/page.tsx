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
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductDetailOptions } from "@/components/products/ProductDetailOptions";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { ProductGrid } from "@/components/products/ProductGrid";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { getDemoProductPrice } from "@/data/demo-product-presentation";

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

  return (
    <>
      <section id="product-main-section" className="border-b border-border-stone bg-[#f3f0e9]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(380px,0.7fr)]">
          <div className="px-3 py-3 sm:px-5 sm:py-5 lg:px-8 lg:py-8">
            <div className="mb-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.1em] text-muted sm:text-[11px]">
              <Link href="/products" className="transition-colors hover:text-ink">Products</Link>
              <span aria-hidden="true">/</span>
              {category && (
                <Link href={`/products/${category.slug}`} className="transition-colors hover:text-ink">
                  {category.name}
                </Link>
              )}
            </div>
            <div className="lg:pr-4">
              <ProductGallery
                images={product.images}
                productName={product.name}
                imageAlt={product.imageAlt}
                isPlaceholder={product.imageIsPlaceholder}
              />
            </div>
          </div>

          <div className="bg-[#f8f6f1] px-6 py-8 sm:px-10 sm:py-12 lg:min-h-[calc(100svh-72px)] lg:px-[clamp(32px,5vw,88px)] lg:py-14">
            <div className="mx-auto flex max-w-[560px] flex-col gap-8 lg:sticky lg:top-28">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                  {product.subcategory && <span>{product.subcategory}</span>}
                  {brand && (
                    <Link href={`/brands/${brand.slug}`} className="hover:text-wakefield-green">
                      {brand.name}
                    </Link>
                  )}
                </div>
                <h1 className="text-[34px] font-medium leading-[1.04] tracking-[-0.05em] text-ink sm:text-[42px] lg:text-[clamp(42px,4vw,64px)]">
                  {product.name}
                </h1>
                <p className="max-w-xl text-[14px] leading-[1.65] text-muted sm:text-[15px]">
                  {product.shortDescription}
                </p>
                <div className="border-y border-ink/15 py-4">
                  <p className="text-[23px] font-medium tracking-[-0.03em] text-ink">
                    {getDemoProductPrice(product.id)}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.09em] text-muted">
                    Indicative sample price · confirm current price with showroom
                  </p>
                </div>
              </div>

              <ProductDetailOptions />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Button href="#product-enquiry" variant="primary" size="lg" withArrow>
                  Request product details
                </Button>
                <Button href="#product-specifications" variant="outline" size="lg">
                  View specifications
                </Button>
              </div>

              <p className="text-[11px] leading-relaxed text-muted">
                Finish availability, specifications and final pricing are confirmed by the Wakefield team.
              </p>

            </div>
          </div>
        </div>
      </section>

      <section id="product-specifications" className="scroll-mt-24 border-b border-border-stone bg-pure-white">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-14">
          <div>
            <EyebrowLabel>PRODUCT DETAILS</EyebrowLabel>
            <h2 className="mt-3 text-[30px] font-medium tracking-[-0.04em] text-ink sm:text-[38px]">
              Details &amp; specifications.
            </h2>
          </div>
          <div className="space-y-8">
            <p className="max-w-3xl text-[15px] leading-[1.75] text-muted">
              {product.description || product.shortDescription}
            </p>
            <ProductSpecifications
              specifications={product.specifications}
              verificationNote={
                product.verificationNote ||
                (product.verificationStatus === "supplied-pending-confirmation"
                  ? "Detailed dimensions, finishes, SKU codes and technical datasheets are subject to verification with Wakefield."
                  : undefined)
              }
            />
          </div>
        </div>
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
            <ProductGrid products={relatedProducts} columns={3} fullWidth />
          </Container>
        </section>
      )}
    </>
  );
}
