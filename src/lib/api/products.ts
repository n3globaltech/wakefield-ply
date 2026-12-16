import {
  getFeaturedProducts,
  getProductBySlug,
  getProductsByBrand,
  getProductsByCategory,
  getPublishedProducts,
} from "@/data/products";
import { categories, getCategoryBySlug } from "@/data/categories";
import { brands, getBrandBySlug } from "@/data/brands";

/**
 * Catalogue data access layer.
 * Currently backed by structured TypeScript modules; ready to swap or augment
 * with remote CMS/ERP API queries when NEXT_PUBLIC_API_BASE_URL is connected.
 */
export const catalogueService = {
  getCategories: () => categories.filter((c) => c.published),
  getCategoryBySlug,
  getProducts: getPublishedProducts,
  getFeaturedProducts,
  getProductBySlug,
  getProductsByCategory,
  getProductsByBrand,
  getBrands: () => brands.filter((b) => b.published),
  getBrandBySlug,
};
