import type { Metadata } from "next";
import Image from "next/image";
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
import { ProductStickyBar } from "@/components/products/ProductStickyBar";
import { SaveProductButton } from "@/components/products/SaveProductButton";
import { ProductSpecifications } from "@/components/products/ProductSpecifications";
import { ProductGrid } from "@/components/products/ProductGrid";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { getDemoProductPrice, getDemoProductPriceAmount } from "@/data/demo-product-presentation";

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
      <ProductStickyBar
        productId={product.id}
        productName={product.name}
        brandName={brand?.name}
        product={{
          id: product.id,
          slug: product.slug,
          name: product.name,
          category: category?.name || product.categorySlug,
          brand: brand?.name,
          image: product.images[0] || category?.image || "/images/categories/plywood/plywood-cover.jpg",
          price: getDemoProductPriceAmount(product.id),
        }}
        suggestions={relatedProducts.slice(0, 2).map((suggestion) => {
          const suggestionBrand = suggestion.brandSlug ? getBrandBySlug(suggestion.brandSlug) : undefined;
          const suggestionCategory = getCategoryBySlug(suggestion.categorySlug);
          return {
            id: suggestion.id,
            slug: suggestion.slug,
            name: suggestion.name,
            category: suggestionCategory?.name || suggestion.categorySlug,
            brand: suggestionBrand?.name,
            image: suggestion.images[0] || suggestionCategory?.image || "/images/categories/plywood/plywood-cover.jpg",
            price: getDemoProductPriceAmount(suggestion.id),
          };
        })}
      />

      <section
        id="product-main-section"
        className="border-b border-border-stone bg-[#faf7f0]"
      >
        <div className="mx-auto grid min-h-[calc(100svh-194px)] max-w-[1920px] grid-cols-1 gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(250px,0.78fr)_minmax(380px,1.42fr)_minmax(270px,0.78fr)] lg:items-center lg:gap-8 lg:px-8 lg:py-10">
          <div className="flex h-full flex-col justify-center py-3 lg:py-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
              {category?.name || product.categorySlug} {product.subcategory ? `· ${product.subcategory}` : ""}
            </p>
            <p className="mt-5 max-w-[360px] text-[14px] leading-[1.55] text-ink sm:text-[15px]">
              {product.shortDescription}
            </p>
            <p className="mt-5 text-[20px] font-medium tracking-[-0.03em] text-ink">
              {getDemoProductPrice(product.id)}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.08em] text-muted">
              Indicative sample price · confirm with showroom
            </p>
            <div className="mt-3">
              <SaveProductButton
                inline
                product={{
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  category: category?.name || product.categorySlug,
                  brand: brand?.name,
                  image: product.images[0] || category?.image || "/images/categories/plywood/plywood-cover.jpg",
                  price: getDemoProductPriceAmount(product.id),
                }}
              />
            </div>
            {product.sourceUrl && (
              <a
                href={product.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 w-fit text-[11px] text-muted underline underline-offset-4 hover:text-ink"
              >
                View Ozone product details
              </a>
            )}

            {product.features && product.features.length > 0 && (
              <ul className="mt-6 max-w-[360px] space-y-2 text-[12px] leading-[1.45] text-ink sm:text-[13px]">
                {product.features.slice(0, 5).map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span aria-hidden="true">·</span>
                    {feature}
                  </li>
                ))}
              </ul>
            )}

            {relatedProducts[0] && (
              <div className="mt-8 max-w-[360px]">
                <p className="mb-3 text-[13px] font-medium">Pairs well with</p>
                <Link
                  href={`/product/${relatedProducts[0].slug}`}
                  className="flex items-center gap-4 bg-[#f1eee8] p-3 transition-colors hover:bg-soft-stone"
                >
                  <span className="relative block h-16 w-20 shrink-0 overflow-hidden bg-warm-white">
                    <Image
                      src={relatedProducts[0].images[0] || "/images/hero/interior-hero.jpg"}
                      alt=""
                      fill
                      unoptimized={relatedProducts[0].images[0]?.endsWith(".svg")}
                      className="object-contain p-2"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[12px] font-medium">{relatedProducts[0].name}</span>
                    <span className="mt-1 block text-[11px] text-muted">Explore related range</span>
                  </span>
                </Link>
              </div>
            )}
          </div>

          <div className="min-w-0">
            <ProductGallery
              images={product.images}
              productName={product.name}
              imageAlt={product.imageAlt}
            />
          </div>

          <aside id="product-options" className="self-center bg-[#f1eee8]">
            <div className="flex gap-1 px-5 pt-4 text-[10px] font-medium uppercase tracking-[0.06em] text-muted">
              <Link href="#product-specifications" className="bg-[#d8d4cd] px-2 py-1 text-ink">Product</Link>
              <Link href="#product-options" className="px-2 py-1 hover:text-ink">Materials</Link>
            </div>
            <ProductDetailOptions />
          </aside>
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
