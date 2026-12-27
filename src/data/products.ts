import type { Product } from "@/types/catalogue";
import { categoryProducts } from "@/data/category-products";
import { dorsetProducts } from "@/data/dorset-products";
import { kitchenAccessoriesProducts } from "@/data/kitchen-accessories-products";
import { ozoneFingerprintProducts } from "@/data/ozone-fingerprint-products";

export const products: Product[] = [
  ...ozoneFingerprintProducts,
  ...dorsetProducts,
  ...kitchenAccessoriesProducts,
  ...categoryProducts,
];

export function getPublishedProducts(): Product[] {
  return products.filter((p) => p.published);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.published && p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug && p.published);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug && p.published);
}

export function getProductsByBrand(brandSlug: string): Product[] {
  return products.filter((p) => p.brandSlug === brandSlug && p.published);
}

export function getRelatedProducts(product: Product): Product[] {
  if (product.relatedProductSlugs && product.relatedProductSlugs.length > 0) {
    const mapped = product.relatedProductSlugs
      .map((slug) => getProductBySlug(slug))
      .filter((p): p is Product => Boolean(p));
    if (mapped.length > 0) return mapped.slice(0, 4);
  }
  return products
    .filter(
      (p) =>
        p.published &&
        p.slug !== product.slug &&
        (p.categorySlug === product.categorySlug ||
          (product.brandSlug && p.brandSlug === product.brandSlug))
    )
    .slice(0, 4);
}
