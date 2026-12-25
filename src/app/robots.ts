import type { MetadataRoute } from "next";
import { getSiteUrl, isSiteIndexable } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/admin/login"],
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    ...(isSiteIndexable() ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
