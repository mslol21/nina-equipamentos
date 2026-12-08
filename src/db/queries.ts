import { unstable_cache } from "next/cache";
import { and, asc, desc, eq, ilike, inArray, ne, or, sql } from "drizzle-orm";
import { getDb } from "./index";
import {
  categories,
  conversionEvents,
  customProjects,
  productImages,
  products,
  productSegments,
  productSpecifications,
  projectImages,
  projectSegments,
  segments,
  siteSettings,
} from "./schema";
import { COMPANY, INITIAL_CATEGORIES, SEGMENTS } from "@/lib/company";

export interface PublicCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string | null;
  sortOrder: number;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface PublicProductImage {
  id: string;
  url: string;
  alt: string;
  sortOrder: number;
}

export interface PublicProductSpec {
  id: string;
  label: string;
  value: string;
}

export interface PublicProduct {
  id: string;
  name: string;
  slug: string;
  subcategory: string | null;
  shortDescription: string;
  description: string;
  availability: string | null;
  isFeatured: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  images: PublicProductImage[];
  specifications: PublicProductSpec[];
  segments: { id: string; name: string; slug: string }[];
  updatedAt: Date;
}

export interface PublicProject {
  id: string;
  title: string;
  slug: string;
  equipmentType: string;
  description: string;
  features: string[];
  images: PublicProductImage[];
  segments: { id: string; name: string; slug: string }[];
  updatedAt: Date;
}

export interface PublicSiteSettings {
  companyName: string;
  logoUrl: string | null;
  address: string;
  whatsapp: string;
  phone: string;
  whatsappCatalogUrl: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  openingHours: string | null;
  commercialNotes: string | null;
  gtmId: string | null;
  ga4Id: string | null;
  metaPixelId: string | null;
  googleAdsId: string | null;
}

const DEFAULT_SETTINGS: PublicSiteSettings = {
  companyName: COMPANY.name,
  logoUrl: null,
  address: COMPANY.address.full,
  whatsapp: COMPANY.contact.whatsappDisplay,
  phone: COMPANY.contact.phoneDisplay,
  whatsappCatalogUrl: COMPANY.contact.whatsappCatalogUrl,
  instagramUrl: null,
  facebookUrl: null,
  openingHours: null,
  commercialNotes: null,
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || null,
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || null,
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || null,
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || null,
};

function fallbackCategories(): PublicCategory[] {
  return INITIAL_CATEGORIES.map((c) => ({
    id: `static-${c.slug}`,
    name: c.name,
    slug: c.slug,
    description: c.description,
    imageUrl: null,
    sortOrder: c.sortOrder,
    seoTitle: c.seoTitle,
    seoDescription: c.seoDescription,
  }));
}

export const getPublicSiteSettings = unstable_cache(
  async (): Promise<PublicSiteSettings> => {
    const db = getDb();
    if (!db) return DEFAULT_SETTINGS;
    try {
      const [row] = await db.select().from(siteSettings).limit(1);
      if (!row) return DEFAULT_SETTINGS;
      return {
        companyName: row.companyName || COMPANY.name,
        logoUrl: row.logoUrl ?? null,
        address: row.address || COMPANY.address.full,
        whatsapp: row.whatsapp || COMPANY.contact.whatsappDisplay,
        phone: row.phone || COMPANY.contact.phoneDisplay,
        whatsappCatalogUrl: row.whatsappCatalogUrl ?? COMPANY.contact.whatsappCatalogUrl,
        instagramUrl: row.instagramUrl ?? null,
        facebookUrl: row.facebookUrl ?? null,
        openingHours: row.openingHours ?? null,
        commercialNotes: row.commercialNotes ?? null,
        gtmId: row.gtmId || process.env.NEXT_PUBLIC_GTM_ID || null,
        ga4Id: row.ga4Id || process.env.NEXT_PUBLIC_GA4_ID || null,
        metaPixelId: row.metaPixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID || null,
        googleAdsId: row.googleAdsId || process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || null,
      };
    } catch {
      return DEFAULT_SETTINGS;
    }
  },
  ["public-site-settings"],
  { revalidate: 300, tags: ["settings"] }
);

export const getPublicCategories = unstable_cache(
  async (): Promise<PublicCategory[]> => {
    const db = getDb();
    if (!db) return fallbackCategories();
    try {
      const rows = await db
        .select()
        .from(categories)
        .where(eq(categories.isVisible, true))
        .orderBy(asc(categories.sortOrder), asc(categories.name));
      if (rows.length === 0) return fallbackCategories();
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        slug: r.slug,
        description: r.description ?? "",
        imageUrl: r.imageUrl ?? null,
        sortOrder: r.sortOrder,
        seoTitle: r.seoTitle ?? null,
        seoDescription: r.seoDescription ?? null,
      }));
    } catch {
      return fallbackCategories();
    }
  },
  ["public-categories"],
  { revalidate: 300, tags: ["categories", "catalog"] }
);

async function hydrateProducts(
  rows: {
    id: string;
    name: string;
    slug: string;
    subcategory: string | null;
    shortDescription: string;
    description: string;
    availability: string | null;
    isFeatured: boolean;
    seoTitle: string | null;
    seoDescription: string | null;
    categoryId: string;
    updatedAt: Date;
  }[]
): Promise<PublicProduct[]> {
  const db = getDb();
  if (!db || rows.length === 0) return [];

  const productIds = rows.map((r) => r.id);
  const categoryIds = Array.from(new Set(rows.map((r) => r.categoryId)));

  const [catRows, imgRows, specRows, segJoinRows] = await Promise.all([
    db.select().from(categories).where(inArray(categories.id, categoryIds)),
    db
      .select()
      .from(productImages)
      .where(inArray(productImages.productId, productIds))
      .orderBy(asc(productImages.sortOrder)),
    db
      .select()
      .from(productSpecifications)
      .where(inArray(productSpecifications.productId, productIds))
      .orderBy(asc(productSpecifications.sortOrder)),
    db
      .select({
        productId: productSegments.productId,
        id: segments.id,
        name: segments.name,
        slug: segments.slug,
      })
      .from(productSegments)
      .innerJoin(segments, eq(productSegments.segmentId, segments.id))
      .where(inArray(productSegments.productId, productIds)),
  ]);

  const catMap = new Map(catRows.map((c) => [c.id, c]));

  return rows.map((p) => {
    const cat = catMap.get(p.categoryId);
    return {
      id: p.id,
      name: p.name,
      slug: p.slug,
      subcategory: p.subcategory,
      shortDescription: p.shortDescription,
      description: p.description,
      availability: p.availability,
      isFeatured: p.isFeatured,
      seoTitle: p.seoTitle,
      seoDescription: p.seoDescription,
      category: cat
        ? { id: cat.id, name: cat.name, slug: cat.slug }
        : { id: p.categoryId, name: "Equipamentos", slug: "catalogo" },
      images: imgRows
        .filter((img) => img.productId === p.id)
        .map((img) => ({
          id: img.id,
          url: img.url,
          alt: img.alt,
          sortOrder: img.sortOrder,
        })),
      specifications: specRows
        .filter((spec) => spec.productId === p.id)
        .map((spec) => ({
          id: spec.id,
          label: spec.label,
          value: spec.value,
        })),
      segments: segJoinRows
        .filter((s) => s.productId === p.id)
        .map((s) => ({ id: s.id, name: s.name, slug: s.slug })),
      updatedAt: p.updatedAt,
    };
  });
}

export const getFeaturedProducts = unstable_cache(
  async (limit = 8): Promise<PublicProduct[]> => {
    const db = getDb();
    if (!db) return [];
    try {
      const rows = await db
        .select()
        .from(products)
        .where(
          and(
            eq(products.isPublished, true),
            eq(products.isArchived, false),
            eq(products.isFeatured, true)
          )
        )
        .orderBy(desc(products.updatedAt))
        .limit(limit);
      return hydrateProducts(rows);
    } catch {
      return [];
    }
  },
  ["featured-products"],
  { revalidate: 120, tags: ["catalog", "products"] }
);

export interface CatalogQueryOptions {
  categorySlug?: string;
  subcategory?: string;
  segmentSlug?: string;
  query?: string;
  featuredOnly?: boolean;
  sort?: "relevance" | "name_asc" | "name_desc" | "recent";
  page?: number;
  pageSize?: number;
}

export interface CatalogQueryResult {
  items: PublicProduct[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  subcategories: string[];
}

export async function queryPublicCatalog(
  options: CatalogQueryOptions = {}
): Promise<CatalogQueryResult> {
  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.min(24, Math.max(1, options.pageSize ?? 12));
  const db = getDb();

  if (!db) {
    const staticCat = options.categorySlug
      ? INITIAL_CATEGORIES.find((c) => c.slug === options.categorySlug)
      : undefined;
    return {
      items: [],
      total: 0,
      page,
      pageSize,
      totalPages: 0,
      subcategories: staticCat ? staticCat.subcategories : [],
    };
  }

  try {
    const conditions = [eq(products.isPublished, true), eq(products.isArchived, false)];

    if (options.categorySlug) {
      const [cat] = await db
        .select({ id: categories.id })
        .from(categories)
        .where(and(eq(categories.slug, options.categorySlug), eq(categories.isVisible, true)))
        .limit(1);
      if (!cat) {
        return { items: [], total: 0, page, pageSize, totalPages: 0, subcategories: [] };
      }
      conditions.push(eq(products.categoryId, cat.id));
    }

    if (options.subcategory) {
      conditions.push(eq(products.subcategory, options.subcategory));
    }

    if (options.featuredOnly) {
      conditions.push(eq(products.isFeatured, true));
    }

    if (options.query?.trim()) {
      const pattern = `%${options.query.trim()}%`;
      conditions.push(
        or(
          ilike(products.name, pattern),
          ilike(products.shortDescription, pattern),
          ilike(products.subcategory, pattern)
        )!
      );
    }

    if (options.segmentSlug) {
      const [seg] = await db
        .select({ id: segments.id })
        .from(segments)
        .where(eq(segments.slug, options.segmentSlug))
        .limit(1);
      if (!seg) {
        return { items: [], total: 0, page, pageSize, totalPages: 0, subcategories: [] };
      }
      const linked = await db
        .select({ productId: productSegments.productId })
        .from(productSegments)
        .where(eq(productSegments.segmentId, seg.id));
      const ids = linked.map((l) => l.productId);
      if (ids.length === 0) {
        return { items: [], total: 0, page, pageSize, totalPages: 0, subcategories: [] };
      }
      conditions.push(inArray(products.id, ids));
    }

    const whereClause = and(...conditions);

    const orderBy =
      options.sort === "name_asc"
        ? [asc(products.name)]
        : options.sort === "name_desc"
          ? [desc(products.name)]
          : options.sort === "recent"
            ? [desc(products.updatedAt)]
            : [desc(products.isFeatured), asc(products.name)];

    const [countResult, rows, subcatRows] = await Promise.all([
      db.select({ count: sql<number>`count(*)::int` }).from(products).where(whereClause),
      db
        .select()
        .from(products)
        .where(whereClause)
        .orderBy(...orderBy)
        .limit(pageSize)
        .offset((page - 1) * pageSize),
      db
        .selectDistinct({ subcategory: products.subcategory })
        .from(products)
        .where(and(eq(products.isPublished, true), eq(products.isArchived, false))),
    ]);

    const total = countResult[0]?.count ?? 0;
    const hydrated = await hydrateProducts(rows);
    const subcategories = subcatRows
      .map((s) => s.subcategory)
      .filter((s): s is string => Boolean(s && s.trim()))
      .sort((a, b) => a.localeCompare(b, "pt-BR"));

    return {
      items: hydrated,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
      subcategories,
    };
  } catch {
    return { items: [], total: 0, page, pageSize, totalPages: 0, subcategories: [] };
  }
}

export async function getPublicProductBySlug(slug: string): Promise<PublicProduct | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const rows = await db
      .select()
      .from(products)
      .where(
        and(eq(products.slug, slug), eq(products.isPublished, true), eq(products.isArchived, false))
      )
      .limit(1);
    if (rows.length === 0) return null;
    const hydrated = await hydrateProducts(rows);
    return hydrated[0] ?? null;
  } catch {
    return null;
  }
}

export async function getRelatedProducts(
  productId: string,
  categoryId: string,
  limit = 4
): Promise<PublicProduct[]> {
  const db = getDb();
  if (!db) return [];
  try {
    const rows = await db
      .select()
      .from(products)
      .where(
        and(
          eq(products.categoryId, categoryId),
          ne(products.id, productId),
          eq(products.isPublished, true),
          eq(products.isArchived, false)
        )
      )
      .orderBy(desc(products.isFeatured), desc(products.updatedAt))
      .limit(limit);
    return hydrateProducts(rows);
  } catch {
    return [];
  }
}

export const getPublishedProjects = unstable_cache(
  async (limit = 24): Promise<PublicProject[]> => {
    const db = getDb();
    if (!db) return [];
    try {
      const rows = await db
        .select()
        .from(customProjects)
        .where(eq(customProjects.isPublished, true))
        .orderBy(desc(customProjects.updatedAt))
        .limit(limit);

      if (rows.length === 0) return [];

      const projectIds = rows.map((r) => r.id);
      const [imgRows, segJoinRows] = await Promise.all([
        db
          .select()
          .from(projectImages)
          .where(inArray(projectImages.projectId, projectIds))
          .orderBy(asc(projectImages.sortOrder)),
        db
          .select({
            projectId: projectSegments.projectId,
            id: segments.id,
            name: segments.name,
            slug: segments.slug,
          })
          .from(projectSegments)
          .innerJoin(segments, eq(projectSegments.segmentId, segments.id))
          .where(inArray(projectSegments.projectId, projectIds)),
      ]);

      return rows
        .map((p) => ({
          id: p.id,
          title: p.title,
          slug: p.slug,
          equipmentType: p.equipmentType,
          description: p.description,
          features: Array.isArray(p.features) ? p.features : [],
          images: imgRows
            .filter((img) => img.projectId === p.id)
            .map((img) => ({
              id: img.id,
              url: img.url,
              alt: img.alt,
              sortOrder: img.sortOrder,
            })),
          segments: segJoinRows
            .filter((s) => s.projectId === p.id)
            .map((s) => ({ id: s.id, name: s.name, slug: s.slug })),
          updatedAt: p.updatedAt,
        }))
        .filter((p) => p.images.length > 0);
    } catch {
      return [];
    }
  },
  ["published-projects"],
  { revalidate: 300, tags: ["projects"] }
);

export async function getAllPublishedProductSlugs(): Promise<{ slug: string; updatedAt: Date }[]> {
  const db = getDb();
  if (!db) return [];
  try {
    return await db
      .select({ slug: products.slug, updatedAt: products.updatedAt })
      .from(products)
      .where(and(eq(products.isPublished, true), eq(products.isArchived, false)));
  } catch {
    return [];
  }
}

export async function getAdminDashboardStats() {
  const db = getDb();
  if (!db) {
    return {
      databaseConnected: false,
      totalProducts: 0,
      publishedProducts: 0,
      hiddenProducts: 0,
      categoriesCount: INITIAL_CATEGORIES.length,
      publishedProjects: 0,
      segmentsCount: SEGMENTS.length,
      topConsultedProducts: [] as { productId: string; name: string; slug: string; count: number }[],
    };
  }

  const [
    totalProductsRes,
    publishedProductsRes,
    hiddenProductsRes,
    categoriesCountRes,
    publishedProjectsRes,
    segmentsCountRes,
    topConsultedRows,
  ] = await Promise.all([
    db.select({ count: sql<number>`count(*)::int` }).from(products).where(eq(products.isArchived, false)),
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(products)
      .where(and(eq(products.isPublished, true), eq(products.isArchived, false))),
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(products)
      .where(and(eq(products.isPublished, false), eq(products.isArchived, false))),
    db.select({ count: sql<number>`count(*)::int` }).from(categories),
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(customProjects)
      .where(eq(customProjects.isPublished, true)),
    db.select({ count: sql<number>`count(*)::int` }).from(segments),
    db
      .select({
        productId: conversionEvents.productId,
        name: products.name,
        slug: products.slug,
        count: sql<number>`count(*)::int`,
      })
      .from(conversionEvents)
      .innerJoin(products, eq(conversionEvents.productId, products.id))
      .groupBy(conversionEvents.productId, products.name, products.slug)
      .orderBy(desc(sql`count(*)`))
      .limit(5),
  ]);

  return {
    databaseConnected: true,
    totalProducts: totalProductsRes[0]?.count ?? 0,
    publishedProducts: publishedProductsRes[0]?.count ?? 0,
    hiddenProducts: hiddenProductsRes[0]?.count ?? 0,
    categoriesCount: categoriesCountRes[0]?.count ?? 0,
    publishedProjects: publishedProjectsRes[0]?.count ?? 0,
    segmentsCount: segmentsCountRes[0]?.count ?? 0,
    topConsultedProducts: topConsultedRows
      .filter((r): r is { productId: string; name: string; slug: string; count: number } =>
        Boolean(r.productId)
      ),
  };
}
