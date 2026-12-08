import type { MetadataRoute } from "next";
import { CUSTOM_SOLUTIONS, INITIAL_CATEGORIES, SEGMENTS } from "@/lib/company";
import { getAllPublishedProductSlugs } from "@/db/queries";
import { getSiteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${siteUrl}/sob-medida`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...CUSTOM_SOLUTIONS.map((s) => ({
      url: `${siteUrl}/sob-medida/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    { url: `${siteUrl}/catalogo`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...INITIAL_CATEGORIES.map((c) => ({
      url: `${siteUrl}/catalogo/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    { url: `${siteUrl}/segmentos`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...SEGMENTS.map((seg) => ({
      url: `${siteUrl}/segmentos/${seg.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteUrl}/projetos`, lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: `${siteUrl}/contato`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${siteUrl}/politica-de-privacidade`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const productSlugs = await getAllPublishedProductSlugs();
  const productRoutes: MetadataRoute.Sitemap = productSlugs.map((p) => ({
    url: `${siteUrl}/produto/${p.slug}`,
    lastModified: p.updatedAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
