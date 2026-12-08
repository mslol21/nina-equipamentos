import {
  pgTable,
  uuid,
  varchar,
  text,
  boolean,
  integer,
  timestamp,
  index,
  uniqueIndex,
  primaryKey,
  jsonb,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const users = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    email: varchar("email", { length: 160 }).notNull(),
    passwordHash: text("password_hash").notNull(),
    role: varchar("role", { length: 32 }).notNull().default("admin"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("users_email_idx").on(table.email)]
);

export const categories = pgTable(
  "categories",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    slug: varchar("slug", { length: 80 }).notNull(),
    description: text("description"),
    imageUrl: text("image_url"),
    sortOrder: integer("sort_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
    seoTitle: varchar("seo_title", { length: 120 }),
    seoDescription: varchar("seo_description", { length: 260 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("categories_slug_idx").on(table.slug),
    index("categories_sort_visible_idx").on(table.isVisible, table.sortOrder),
  ]
);

export const products = pgTable(
  "products",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    categoryId: uuid("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "restrict" }),
    name: varchar("name", { length: 160 }).notNull(),
    slug: varchar("slug", { length: 120 }).notNull(),
    subcategory: varchar("subcategory", { length: 80 }),
    shortDescription: varchar("short_description", { length: 320 }).notNull(),
    description: text("description").notNull(),
    availability: varchar("availability", { length: 32 }),
    isFeatured: boolean("is_featured").notNull().default(false),
    isPublished: boolean("is_published").notNull().default(false),
    isArchived: boolean("is_archived").notNull().default(false),
    seoTitle: varchar("seo_title", { length: 120 }),
    seoDescription: varchar("seo_description", { length: 260 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("products_slug_idx").on(table.slug),
    index("products_category_idx").on(table.categoryId),
    index("products_published_featured_idx").on(
      table.isPublished,
      table.isArchived,
      table.isFeatured
    ),
  ]
);

export const productImages = pgTable(
  "product_images",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    url: text("url").notNull(),
    alt: varchar("alt", { length: 180 }).notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("product_images_product_idx").on(table.productId, table.sortOrder)]
);

export const productSpecifications = pgTable(
  "product_specifications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    label: varchar("label", { length: 80 }).notNull(),
    value: varchar("value", { length: 200 }).notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [index("product_specs_product_idx").on(table.productId, table.sortOrder)]
);

export const segments = pgTable(
  "segments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    slug: varchar("slug", { length: 90 }).notNull(),
    description: text("description"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("segments_slug_idx").on(table.slug)]
);

export const productSegments = pgTable(
  "product_segments",
  {
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    segmentId: uuid("segment_id")
      .notNull()
      .references(() => segments.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.productId, table.segmentId] })]
);

export const customProjects = pgTable(
  "custom_projects",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    title: varchar("title", { length: 160 }).notNull(),
    slug: varchar("slug", { length: 120 }).notNull(),
    equipmentType: varchar("equipment_type", { length: 100 }).notNull(),
    description: text("description").notNull(),
    features: jsonb("features").$type<string[]>().notNull().default([]),
    isPublished: boolean("is_published").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("custom_projects_slug_idx").on(table.slug),
    index("custom_projects_published_idx").on(table.isPublished),
  ]
);

export const projectImages = pgTable(
  "project_images",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => customProjects.id, { onDelete: "cascade" }),
    url: text("url").notNull(),
    alt: varchar("alt", { length: 180 }).notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("project_images_project_idx").on(table.projectId, table.sortOrder)]
);

export const projectSegments = pgTable(
  "project_segments",
  {
    projectId: uuid("project_id")
      .notNull()
      .references(() => customProjects.id, { onDelete: "cascade" }),
    segmentId: uuid("segment_id")
      .notNull()
      .references(() => segments.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.projectId, table.segmentId] })]
);

export const siteSettings = pgTable("site_settings", {
  id: integer("id").primaryKey().default(1),
  companyName: varchar("company_name", { length: 160 }).notNull(),
  logoUrl: text("logo_url"),
  address: varchar("address", { length: 240 }).notNull(),
  whatsapp: varchar("whatsapp", { length: 30 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  whatsappCatalogUrl: text("whatsapp_catalog_url"),
  instagramUrl: text("instagram_url"),
  facebookUrl: text("facebook_url"),
  openingHours: varchar("opening_hours", { length: 240 }),
  commercialNotes: varchar("commercial_notes", { length: 400 }),
  gtmId: varchar("gtm_id", { length: 40 }),
  ga4Id: varchar("ga4_id", { length: 40 }),
  metaPixelId: varchar("meta_pixel_id", { length: 40 }),
  googleAdsId: varchar("google_ads_id", { length: 40 }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

/**
 * Mensuração agregada de consultas de produto (sem PII) para alimentar
 * o indicador "Produtos mais consultados" no painel administrativo.
 */
export const conversionEvents = pgTable(
  "conversion_events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    eventType: varchar("event_type", { length: 40 }).notNull(),
    productId: uuid("product_id").references(() => products.id, { onDelete: "set null" }),
    ctaLocation: varchar("cta_location", { length: 80 }),
    pagePath: varchar("page_path", { length: 200 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("conversion_events_product_idx").on(table.productId),
    index("conversion_events_created_idx").on(table.createdAt),
  ]
);

export const categoriesRelations = relations(categories, ({ many }) => ({
  products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id],
  }),
  images: many(productImages),
  specifications: many(productSpecifications),
  productSegments: many(productSegments),
}));

export const productImagesRelations = relations(productImages, ({ one }) => ({
  product: one(products, {
    fields: [productImages.productId],
    references: [products.id],
  }),
}));

export const productSpecificationsRelations = relations(productSpecifications, ({ one }) => ({
  product: one(products, {
    fields: [productSpecifications.productId],
    references: [products.id],
  }),
}));

export const segmentsRelations = relations(segments, ({ many }) => ({
  productSegments: many(productSegments),
  projectSegments: many(projectSegments),
}));

export const productSegmentsRelations = relations(productSegments, ({ one }) => ({
  product: one(products, {
    fields: [productSegments.productId],
    references: [products.id],
  }),
  segment: one(segments, {
    fields: [productSegments.segmentId],
    references: [segments.id],
  }),
}));

export const customProjectsRelations = relations(customProjects, ({ many }) => ({
  images: many(projectImages),
  projectSegments: many(projectSegments),
}));

export const projectImagesRelations = relations(projectImages, ({ one }) => ({
  project: one(customProjects, {
    fields: [projectImages.projectId],
    references: [customProjects.id],
  }),
}));

export const projectSegmentsRelations = relations(projectSegments, ({ one }) => ({
  project: one(customProjects, {
    fields: [projectSegments.projectId],
    references: [customProjects.id],
  }),
  segment: one(segments, {
    fields: [projectSegments.segmentId],
    references: [segments.id],
  }),
}));
