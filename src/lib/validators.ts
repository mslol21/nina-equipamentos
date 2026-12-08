import { z } from "zod";

export const availabilitySchema = z.enum(["available", "on_order", "consult"]).nullable().optional();

export const productSpecSchema = z.object({
  label: z.string().trim().min(1, "Informe o nome da especificação").max(80),
  value: z.string().trim().min(1, "Informe o valor da especificação").max(200),
});

export const productImageSchema = z.object({
  url: z.string().trim().url("URL de imagem inválida").max(1000),
  alt: z.string().trim().min(1, "Informe o texto alternativo da imagem").max(180),
  sortOrder: z.number().int().min(0).default(0),
});

export const productInputSchema = z.object({
  name: z.string().trim().min(2, "Nome obrigatório (mínimo 2 caracteres)").max(160),
  slug: z
    .string()
    .trim()
    .min(2, "Slug obrigatório")
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug deve conter apenas letras minúsculas, números e hífens"),
  categoryId: z.string().uuid("Categoria inválida"),
  subcategory: z.string().trim().max(80).nullable().optional(),
  shortDescription: z.string().trim().min(10, "Descrição curta obrigatória").max(320),
  description: z.string().trim().min(10, "Descrição comercial obrigatória").max(4000),
  availability: availabilitySchema,
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  isArchived: z.boolean().default(false),
  seoTitle: z.string().trim().max(120).nullable().optional(),
  seoDescription: z.string().trim().max(260).nullable().optional(),
  segmentIds: z.array(z.string().uuid()).default([]),
  specifications: z.array(productSpecSchema).max(30).default([]),
  images: z.array(productImageSchema).max(12).default([]),
});

export const categoryInputSchema = z.object({
  name: z.string().trim().min(2, "Nome obrigatório").max(100),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug inválido"),
  description: z.string().trim().max(500).nullable().optional(),
  imageUrl: z.string().trim().url("URL inválida").max(1000).nullable().optional().or(z.literal("")),
  sortOrder: z.number().int().min(0).max(999).default(0),
  isVisible: z.boolean().default(true),
  seoTitle: z.string().trim().max(120).nullable().optional(),
  seoDescription: z.string().trim().max(260).nullable().optional(),
});

export const customProjectInputSchema = z.object({
  title: z.string().trim().min(3, "Título obrigatório").max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug inválido"),
  equipmentType: z.string().trim().min(2, "Tipo de equipamento obrigatório").max(100),
  description: z.string().trim().min(10, "Descrição obrigatória").max(3000),
  features: z.array(z.string().trim().min(1).max(160)).max(20).default([]),
  isPublished: z.boolean().default(false),
  segmentIds: z.array(z.string().uuid()).default([]),
  images: z.array(productImageSchema).max(12).default([]),
});

export const siteSettingsInputSchema = z.object({
  companyName: z.string().trim().min(2).max(160),
  logoUrl: z.string().trim().url().max(1000).nullable().optional().or(z.literal("")),
  address: z.string().trim().min(5).max(240),
  whatsapp: z.string().trim().min(8).max(30),
  phone: z.string().trim().min(8).max(30),
  whatsappCatalogUrl: z.string().trim().url().max(500).nullable().optional().or(z.literal("")),
  instagramUrl: z.string().trim().url().max(500).nullable().optional().or(z.literal("")),
  facebookUrl: z.string().trim().url().max(500).nullable().optional().or(z.literal("")),
  openingHours: z.string().trim().max(240).nullable().optional(),
  commercialNotes: z.string().trim().max(400).nullable().optional(),
  gtmId: z.string().trim().max(40).nullable().optional(),
  ga4Id: z.string().trim().max(40).nullable().optional(),
  metaPixelId: z.string().trim().max(40).nullable().optional(),
  googleAdsId: z.string().trim().max(40).nullable().optional(),
});

export const loginInputSchema = z.object({
  email: z.string().trim().email("E-mail inválido").max(160),
  password: z.string().min(8, "Senha deve ter no mínimo 8 caracteres").max(128),
});

export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

export type ProductInput = z.infer<typeof productInputSchema>;
export type CategoryInput = z.infer<typeof categoryInputSchema>;
export type CustomProjectInput = z.infer<typeof customProjectInputSchema>;
export type SiteSettingsInput = z.infer<typeof siteSettingsInputSchema>;
