import Image from "next/image";
import Link from "next/link";
import type { Category, Product } from "@/types/catalogue";
import { brands } from "@/data/brands";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { EyebrowLabel } from "@/components/ui/EyebrowLabel";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";
import { CategoryProductBrowser } from "./CategoryProductBrowser";

type CategoryPageTemplateProps = {
  category: Category;
  products: Product[];
};

export function CategoryPageTemplate({
  category,
  products,
}: CategoryPageTemplateProps) {
  const isSvg = category.image.endsWith(".svg");

  const brandSlugsInCategory = Array.from(
    new Set(
      products.map((p) => p.brandSlug).filter((s): s is string => Boolean(s))
    )
  );
  const brandsInCategory = brands.filter((b) =>
    brandSlugsInCategory.includes(b.slug)
  );

  const quoteHref = `/request-a-quote?category=${encodeURIComponent(
    category.name
  )}`;

  return (
    <>
      {/* Category Hero */}
      <section className="border-b border-border-stone bg-warm-white">
        <Container className="py-12 sm:py-16 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              { label: category.name },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 space-y-5">
              <EyebrowLabel>PRODUCT CATEGORY</EyebrowLabel>
              <h1 className="text-[34px] sm:text-[46px] lg:text-[56px] font-semibold tracking-[-0.025em] leading-[1.06] text-ink">
                {category.name}
              </h1>
              <p className="max-w-2xl text-[16px] sm:text-[18px] leading-[1.6] text-muted">
                {category.longDescription || category.description}
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Button href={quoteHref} variant="primary" size="lg" withArrow>
                  {category.ctaLabel.replace("Explore", "Enquire About")}
                </Button>
                <Button href="/contact-us" variant="outline" size="lg">
                  Speak With Showroom
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-border-stone bg-soft-stone">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  unoptimized={isSvg}
                  preload
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              {category.imageIsPlaceholder && (
                <p className="mt-2 text-[12px] text-muted">
                  Illustrative category placeholder visual.
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Products or Data-Gap Introduction */}
      <section className="bg-pure-white border-b border-border-stone">
        <Container className="py-14 sm:py-20 lg:py-24 space-y-10">
          {products.length > 0 ? (
            <>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-2">
                  <EyebrowLabel>AVAILABLE RANGE</EyebrowLabel>
                  <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-ink">
                    Supplied {category.name} Product Lines
                  </h2>
                </div>
                <p className="text-[14px] text-muted">
                  {products.length}{" "}
                  {products.length === 1 ? "product line" : "product lines"}{" "}
                  listed
                </p>
              </div>

              <CategoryProductBrowser
                products={products}
                subcategories={category.subcategories}
                brandsInCategory={brandsInCategory}
              />

              {category.slug === "plywood" && (
                <div className="rounded-[4px] border border-border-stone bg-warm-white p-6 sm:p-8 space-y-4">
                  <EyebrowLabel>SPECIFICATION REFERENCE [CONFIRM]</EyebrowLabel>
                  <h3 className="text-[20px] font-semibold text-ink">
                    Supplied Plywood Specification Reference
                  </h3>
                  <p className="max-w-3xl text-[14px] leading-[1.6] text-muted">
                    The reference parameters below are from the initial
                    catalogue brief and must be confirmed against individual
                    product datasheets prior to order specification:
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 pt-2">
                    <div className="rounded-[3px] border border-border-stone bg-pure-white p-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Type Reference
                      </span>
                      <span className="mt-1 block text-[15px] font-semibold text-ink">
                        Calibrated BWP Plywood [CONFIRM]
                      </span>
                    </div>
                    <div className="rounded-[3px] border border-border-stone bg-pure-white p-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Standard Reference
                      </span>
                      <span className="mt-1 block text-[15px] font-semibold text-ink">
                        IS 710 / IS 303 [CONFIRM]
                      </span>
                    </div>
                    <div className="rounded-[3px] border border-border-stone bg-pure-white p-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Thickness Reference
                      </span>
                      <span className="mt-1 block text-[15px] font-semibold text-ink">
                        6 mm – 19 mm [CONFIRM]
                      </span>
                    </div>
                    <div className="rounded-[3px] border border-border-stone bg-pure-white p-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Sheet Size Reference
                      </span>
                      <span className="mt-1 block text-[15px] font-semibold text-ink">
                        2440 × 1220 mm [CONFIRM]
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {category.dataGapNote && (
                <p className="rounded-[4px] border border-border-stone bg-soft-stone/70 px-5 py-4 text-[13px] leading-[1.6] text-muted">
                  {category.dataGapNote}
                </p>
              )}
            </>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <EyebrowLabel>SHOWROOM ENQUIRY</EyebrowLabel>
                <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-ink">
                  Explore {category.name} Options With Our Team
                </h2>
                <p className="text-[16px] leading-[1.65] text-muted">
                  {category.longDescription || category.description}
                </p>
                {category.dataGapNote && (
                  <p className="rounded-[4px] border border-border-stone bg-warm-white p-4 text-[14px] leading-[1.6] text-muted">
                    {category.dataGapNote}
                  </p>
                )}
                <div className="pt-2 flex flex-wrap gap-3">
                  <Button href={quoteHref} variant="primary" size="lg" withArrow>
                    Enquire About {category.name}
                  </Button>
                  <Link
                    href="/products"
                    className="inline-flex min-h-[48px] items-center rounded-[3px] border border-border-stone px-5 text-[14px] font-semibold text-ink hover:border-wakefield-green"
                  >
                    Browse Other Categories
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6 rounded-[4px] border border-border-stone bg-warm-white p-6 sm:p-8">
                <div className="space-y-2">
                  <h3 className="text-[17px] font-semibold text-ink">
                    Product Subcategories{" "}
                    {category.subcategoriesStatus === "pending-confirmation" &&
                      "(To Confirm)"}
                  </h3>
                  <ul className="space-y-2 text-[14px] text-muted">
                    {category.subcategories.map((sub) => (
                      <li key={sub} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-wakefield-green"
                        />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border-stone pt-5 space-y-2">
                  <h3 className="text-[17px] font-semibold text-ink">
                    Details Available on Enquiry
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.detailFields.map((field) => (
                      <span
                        key={field}
                        className="rounded-[2px] border border-border-stone bg-pure-white px-2.5 py-1 text-[12px] font-medium text-ink"
                      >
                        {field}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>

      <CTASection
        heading={`Enquire About ${category.name}`}
        description={`Share your ${category.name.toLowerCase()} requirements with our Kannur showroom team for product options, availability and quotation support.`}
        primaryLabel={`Request ${category.name} Quote`}
        primaryHref={quoteHref}
      />
    </>
  );
}
