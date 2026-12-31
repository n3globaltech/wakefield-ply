import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown, FileDown } from "lucide-react";
import { getCategoryBySlug } from "@/data/categories";
import { getBrandBySlug } from "@/data/brands";
import {
  getProductBySlug,
  getPublishedProducts,
  getRelatedProducts,
} from "@/data/products";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductMediaAndOptions } from "@/components/products/ProductMediaAndOptions";
import styles from "./detail.module.css";
import { ProductBackButton } from "@/components/products/ProductBackButton";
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

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={
      <div role="status" className="grid min-h-[calc(100svh-72px)] place-items-center bg-[#faf7f0] text-sm text-muted">
        Loading product…
      </div>
    }>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({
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

  const cartProduct = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: category?.name || product.categorySlug,
    brand: brand?.name,
    image: product.images[0] || category?.image || "/images/categories/plywood/plywood-cover.jpg",
    price: getDemoProductPriceAmount(product.id),
  };
  const suggestions = relatedProducts.slice(0, 2).map((suggestion) => {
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
  });

  return (
    <>
      <section
        id="product-main-section"
        className="border-b border-border-stone bg-[#faf7f0]"
      >
        <div className="mx-auto hidden max-w-[1920px] lg:block lg:px-8 lg:pt-3">
          <ProductBackButton
            fallbackHref={category ? `/products/${category.slug}` : "/products"}
            label={category ? `Back to ${category.name}` : "Back to Products"}
          />
        </div>
        <div className={styles.layout}>
          <div className={styles.info}>
            <header className={styles.title}>
              <h1>{product.name}</h1>
              <div className="lg:hidden">
                <SaveProductButton dark product={cartProduct} />
              </div>
              <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
                {category?.name || product.categorySlug} {product.subcategory ? `· ${product.subcategory}` : ""}
              </p>
            </header>
            <p className="mt-4 max-w-[380px] text-[14px] leading-[1.55] text-ink sm:text-[15px]">
              {product.shortDescription}
            </p>
            <p className="mt-4 hidden lg:block text-[20px] font-medium tracking-[-0.03em] text-ink">
              {getDemoProductPrice(product.id)}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.08em] text-muted">
              Indicative sample price · confirm with showroom
            </p>
            <div className="mt-3 hidden lg:block">
              <SaveProductButton inline product={cartProduct} />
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
              <details open className="group max-w-[380px] border-y border-ink/10">
                <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[13px] font-medium [&::-webkit-details-marker]:hidden">
                  Key Highlights
                  <ChevronDown aria-hidden="true" size={16} className="transition-transform group-open:rotate-180" />
                </summary>
                <ul className="list-disc space-y-1 pb-3 pl-4 text-[13px] marker:text-wakefield-green">
                  {product.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </details>
            )}

            {relatedProducts[0] && (
              <div className="mt-5 max-w-[380px]">
                <p className="mb-2 text-[13px] font-medium">Pairs well with</p>
                <Link
                  href={`/product/${relatedProducts[0].slug}`}
                  className="flex items-center gap-4 bg-[#f1eee8] p-2 transition-colors hover:bg-soft-stone"
                >
                  <span className="relative block h-12 w-16 shrink-0 overflow-hidden bg-warm-white">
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

          <ProductMediaAndOptions
            product={cartProduct}
            suggestions={suggestions}
            images={product.images}
            imageAlt={product.imageAlt}
            finishes={product.finishes || []}
            variants={product.variants}
            specifications={
              <ProductSpecifications
                description={product.description || product.shortDescription}
                specifications={product.specifications}
                verificationNote={product.verificationNote ||
                  (product.verificationStatus === "supplied-pending-confirmation"
                    ? "Detailed dimensions, finishes, SKU codes and technical datasheets are subject to verification with Wakefield."
                    : undefined)}
              />
            }
          />
        </div>
      </section>

      {product.downloads && product.downloads.length > 0 && (
        <section className="border-b border-border-stone bg-pure-white">
          <Container className="py-12 sm:py-16">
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
          </Container>
        </section>
      )}

      {relatedProducts.length > 0 && (
        <section className="bg-warm-white">
          <Container className="space-y-6 py-9 sm:space-y-10 sm:py-20 lg:py-24">
            <SectionHeading
              eyebrow="EXPLORE SIMILAR OPTIONS"
              title="Related Products"
              action={
                category ? (
                  <Button href={`/products/${category.slug}`} variant="link" withArrow>
                    View All {category.name}
                  </Button>
                ) : undefined
              }
            />
            <ProductGrid products={relatedProducts} columns={3} fullWidth />
          </Container>
        </section>
      )}

      {/* Product-Specific Enquiry Section */}
      <section
        id="product-enquiry"
        className="border-b border-border-stone bg-pure-white scroll-mt-24"
      >
        <Container size="narrow" className="py-9 sm:py-20">
          <EnquiryForm
            productId={product.id}
            productName={product.name}
            productSlug={product.slug}
            categoryName={category?.name || product.categorySlug}
            brandName={brand?.name}
          />
        </Container>
      </section>
    </>
  );
}
