import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { brands } from "@/data/brands";
import { getPublishedProducts } from "@/data/products";

const LAST_UPDATED = "2026-12-16";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/about-us",
    "/video-gallery",
    "/products",
    "/brands",
    "/contact-us",
    "/request-a-quote",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const categoryRoutes = categories
    .filter((c) => c.published)
    .map((category) => ({
      url: `${baseUrl}/products/${category.slug}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));

  const productRoutes = getPublishedProducts().map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const brandRoutes = brands
    .filter((b) => b.published)
    .map((brand) => ({
      url: `${baseUrl}/brands/${brand.slug}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...brandRoutes];
}
