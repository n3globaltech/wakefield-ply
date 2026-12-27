import Link from "next/link";
import type { Category, Product } from "@/types/catalogue";
import { brands } from "@/data/brands";
import { categoryShowcases } from "@/data/category-showcases";
import { CategoryProductBrowser } from "./CategoryProductBrowser";
import { CollectionHeader } from "./CollectionHeader";
import { CategoryHotspotShowcase } from "./CategoryHotspotShowcase";

type CategoryPageTemplateProps = {
  category: Category;
  products: Product[];
};

export function CategoryPageTemplate({ category, products }: CategoryPageTemplateProps) {
  const brandSlugs = new Set(products.map((product) => product.brandSlug));
  const brandsInCategory = brands.filter((brand) => brandSlugs.has(brand.slug));
  const showcase = categoryShowcases[category.slug];

  const heroShowcase = showcase ? (
    <CategoryHotspotShowcase
      categoryName={category.name}
      title={showcase.title}
      desktopImage={showcase.desktopImage}
      mobileImage={showcase.mobileImage}
      hotspots={showcase.hotspots}
      products={products}
    />
  ) : undefined;

  return (
    <section className="min-h-[70vh] bg-warm-white text-ink">
      {products.length > 0 ? (
        <CategoryProductBrowser
          title={category.name}
          products={products}
          subcategories={category.subcategories}
          brandsInCategory={brandsInCategory}
          heroShowcase={heroShowcase}
        />
      ) : (
        <div>
          <CollectionHeader title={category.name} />
          <div className="px-5 pb-16 sm:px-7 lg:px-8">
            <p className="text-sm text-muted">No product lines are listed for this category yet.</p>
            <Link
              href={`/request-a-quote?category=${encodeURIComponent(category.name)}`}
              className="mt-4 inline-block text-sm font-semibold underline underline-offset-4"
            >
              Enquire about {category.name}
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
