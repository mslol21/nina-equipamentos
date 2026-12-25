import type { Metadata } from "next";
import { COMPANY, type FaqItem } from "./company";
import { getSiteUrl, isSiteIndexable } from "./utils";
import type { PublicProduct } from "@/db/queries";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  ogImage,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  ogImage?: string;
}): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = new URL(normalizedPath, siteUrl).href;
  const socialImage = new URL(ogImage || "/images/equipamentos/hero-inox.jpg", siteUrl).href;
  const imageAlt = ogImage ? title : "Referência ilustrativa de mobiliário comercial em aço inox";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex || !isSiteIndexable()
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: canonicalUrl,
      siteName: COMPANY.name,
      title,
      description,
      images: [{ url: socialImage, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: socialImage, alt: imageAlt }],
    },
  };
}

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: COMPANY.name,
    url: siteUrl,
    telephone: "+55-11-4213-0595",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+55-11-93449-9175",
        contactType: "sales",
        areaServed: COMPANY.serviceArea,
        availableLanguage: "Portuguese",
      },
      {
        "@type": "ContactPoint",
        telephone: "+55-11-4213-0595",
        contactType: "customer service",
        areaServed: COMPANY.serviceArea,
        availableLanguage: "Portuguese",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      addressCountry: COMPANY.address.country,
    },
  };
}

export function buildLocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": `${siteUrl}/#organization`,
    name: COMPANY.name,
    description: COMPANY.seo.defaultDescription,
    url: siteUrl,
    telephone: "+55-11-4213-0595",
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      addressCountry: COMPANY.address.country,
    },
    areaServed: [
      {
        "@type": "City",
        name: "São Paulo",
      },
      {
        "@type": "AdministrativeArea",
        name: "Grande São Paulo",
      },
    ],
    hasMap: COMPANY.address.googleMapsDirectionsUrl,
  };
}

export function buildWebSiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: COMPANY.name,
    url: siteUrl,
    inLanguage: "pt-BR",
    publisher: { "@id": `${siteUrl}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/catalogo?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: new URL(item.href, siteUrl).href,
    })),
  };
}

export function buildServiceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}${path}#service`,
    name,
    description,
    url: `${siteUrl}${path}`,
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    areaServed: COMPANY.serviceArea,
    serviceType: "Fabricação de equipamentos comerciais sob medida",
  };
}

export function buildProductJsonLd(product: PublicProduct) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    category: product.category.name,
    url: `${siteUrl}/produto/${product.slug}`,
    ...(product.images.length > 0
      ? { image: product.images.map((img) => new URL(img.url, siteUrl).href) }
      : {}),
    ...(product.specifications.length > 0
      ? {
          additionalProperty: product.specifications.map((spec) => ({
            "@type": "PropertyValue",
            name: spec.label,
            value: spec.value,
          })),
        }
      : {}),
  };
}

export function buildItemListJsonLd({
  name,
  items,
}: {
  name: string;
  items: { name: string; href: string }[];
}) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: `${siteUrl}${item.href}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
