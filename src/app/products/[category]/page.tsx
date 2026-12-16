import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { CategoryPageTemplate } from "@/components/products/CategoryPageTemplate";

export function generateStaticParams() {
  return categories
    .filter((c) => c.published)
    .map((category) => ({
      category: category.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: `${category.name} | Wakefield Product Catalogue`,
    description: category.longDescription || category.description,
    alternates: {
      canonical: `/products/${category.slug}`,
    },
  };
}

export default async function CategoryRoutePage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category.slug);

  return <CategoryPageTemplate category={category} products={categoryProducts} />;
}
