import type { MetadataRoute } from "next";
import { CUSTOM_SOLUTIONS, INITIAL_CATEGORIES, SEGMENTS } from "@/lib/company";
import { getAllPublishedProductSlugs, getPublicCategories } from "@/db/queries";
import { getSiteUrl, isSiteIndexable } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isSiteIndexable()) return [];
  const siteUrl = getSiteUrl();
  const [categories, productSlugs] = await Promise.all([
    getPublicCategories(),
    getAllPublishedProductSlugs(),
  ]);
  const categorySlugs = [...new Set([
    ...INITIAL_CATEGORIES.map((category) => category.slug),
    ...categories.map((category) => category.slug),
  ])];

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${siteUrl}/sob-medida`, changeFrequency: "weekly", priority: 0.9 },
    ...CUSTOM_SOLUTIONS.map((s) => ({
      url: `${siteUrl}/sob-medida/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${siteUrl}/catalogo`, changeFrequency: "daily", priority: 0.9 },
    ...categorySlugs.map((slug) => ({
      url: `${siteUrl}/catalogo/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    { url: `${siteUrl}/segmentos`, changeFrequency: "monthly", priority: 0.8 },
    ...SEGMENTS.map((seg) => ({
      url: `${siteUrl}/segmentos/${seg.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteUrl}/projetos`, changeFrequency: "weekly", priority: 0.75 },
    { url: `${siteUrl}/contato`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${siteUrl}/politica-de-privacidade`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = productSlugs.map((p) => ({
    url: `${siteUrl}/produto/${p.slug}`,
    lastModified: p.updatedAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
