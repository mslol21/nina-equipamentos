"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { eq } from "drizzle-orm";
import { requireDb } from "@/db";
import {
  categories,
  customProjects,
  productImages,
  products,
  productSegments,
  productSpecifications,
  projectImages,
  projectSegments,
  siteSettings,
} from "@/db/schema";
import { requireAdminSession } from "@/lib/auth";
import {
  categoryInputSchema,
  customProjectInputSchema,
  productInputSchema,
  siteSettingsInputSchema,
  type CategoryInput,
  type CustomProjectInput,
  type ProductInput,
  type SiteSettingsInput,
} from "@/lib/validators";

export interface ActionResult<T = unknown> {
  ok: boolean;
  error?: string;
  data?: T;
}

function revalidateCatalogPages() {
  revalidateTag("catalog");
  revalidateTag("products");
  revalidateTag("categories");
  revalidatePath("/");
  revalidatePath("/catalogo");
  revalidatePath("/admin");
  revalidatePath("/admin/produtos");
  revalidatePath("/admin/categorias");
  revalidatePath("/sitemap.xml");
}

export async function saveProductAction(
  input: ProductInput,
  existingId?: string
): Promise<ActionResult<{ id: string }>> {
  try {
    await requireAdminSession();
    const parsed = productInputSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
    }

    const db = requireDb();
    const data = parsed.data;
    let productId = existingId;

    if (existingId) {
      await db
        .update(products)
        .set({
          name: data.name,
          slug: data.slug,
          categoryId: data.categoryId,
          subcategory: data.subcategory || null,
          shortDescription: data.shortDescription,
          description: data.description,
          availability: data.availability || null,
          isFeatured: data.isFeatured,
          isPublished: data.isPublished,
          isArchived: data.isArchived,
          seoTitle: data.seoTitle || null,
          seoDescription: data.seoDescription || null,
          updatedAt: new Date(),
        })
        .where(eq(products.id, existingId));

      await Promise.all([
        db.delete(productImages).where(eq(productImages.productId, existingId)),
        db.delete(productSpecifications).where(eq(productSpecifications.productId, existingId)),
        db.delete(productSegments).where(eq(productSegments.productId, existingId)),
      ]);
    } else {
      const [inserted] = await db
        .insert(products)
        .values({
          name: data.name,
          slug: data.slug,
          categoryId: data.categoryId,
          subcategory: data.subcategory || null,
          shortDescription: data.shortDescription,
          description: data.description,
          availability: data.availability || null,
          isFeatured: data.isFeatured,
          isPublished: data.isPublished,
          isArchived: data.isArchived,
          seoTitle: data.seoTitle || null,
          seoDescription: data.seoDescription || null,
        })
        .returning({ id: products.id });

      productId = inserted?.id;
    }

    if (!productId) {
      return { ok: false, error: "Não foi possível salvar o produto." };
    }

    if (data.images.length > 0) {
      await db.insert(productImages).values(
        data.images.map((img, idx) => ({
          productId: productId!,
          url: img.url,
          alt: img.alt,
          sortOrder: idx,
        }))
      );
    }

    if (data.specifications.length > 0) {
      await db.insert(productSpecifications).values(
        data.specifications.map((spec, idx) => ({
          productId: productId!,
          label: spec.label,
          value: spec.value,
          sortOrder: idx,
        }))
      );
    }

    if (data.segmentIds.length > 0) {
      await db.insert(productSegments).values(
        data.segmentIds.map((segmentId) => ({
          productId: productId!,
          segmentId,
        }))
      );
    }

    revalidateCatalogPages();
    revalidatePath(`/produto/${data.slug}`);
    return { ok: true, data: { id: productId } };
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return { ok: false, error: "Sessão expirada. Faça login novamente." };
    }
    return { ok: false, error: "Erro ao salvar produto. Verifique se o slug já está em uso." };
  }
}

export async function toggleProductPublishAction(
  productId: string,
  isPublished: boolean
): Promise<ActionResult> {
  try {
    await requireAdminSession();
    const db = requireDb();
    await db
      .update(products)
      .set({ isPublished, updatedAt: new Date() })
      .where(eq(products.id, productId));
    revalidateCatalogPages();
    return { ok: true };
  } catch {
    return { ok: false, error: "Não foi possível atualizar o status de publicação." };
  }
}

export async function archiveProductAction(productId: string): Promise<ActionResult> {
  try {
    await requireAdminSession();
    const db = requireDb();
    await db
      .update(products)
      .set({ isArchived: true, isPublished: false, updatedAt: new Date() })
      .where(eq(products.id, productId));
    revalidateCatalogPages();
    return { ok: true };
  } catch {
    return { ok: false, error: "Não foi possível arquivar o produto." };
  }
}

export async function saveCategoryAction(
  input: CategoryInput,
  existingId?: string
): Promise<ActionResult> {
  try {
    await requireAdminSession();
    const parsed = categoryInputSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
    }

    const db = requireDb();
    const data = parsed.data;
    const payload = {
      name: data.name,
      slug: data.slug,
      description: data.description || null,
      imageUrl: data.imageUrl || null,
      sortOrder: data.sortOrder,
      isVisible: data.isVisible,
      seoTitle: data.seoTitle || null,
      seoDescription: data.seoDescription || null,
      updatedAt: new Date(),
    };

    if (existingId) {
      await db.update(categories).set(payload).where(eq(categories.id, existingId));
    } else {
      await db.insert(categories).values(payload);
    }

    revalidateCatalogPages();
    return { ok: true };
  } catch {
    return { ok: false, error: "Erro ao salvar categoria. Verifique se o slug já existe." };
  }
}

export async function saveCustomProjectAction(
  input: CustomProjectInput,
  existingId?: string
): Promise<ActionResult> {
  try {
    await requireAdminSession();
    const parsed = customProjectInputSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
    }

    const db = requireDb();
    const data = parsed.data;
    let projectId = existingId;

    if (existingId) {
      await db
        .update(customProjects)
        .set({
          title: data.title,
          slug: data.slug,
          equipmentType: data.equipmentType,
          description: data.description,
          features: data.features,
          isPublished: data.isPublished,
          updatedAt: new Date(),
        })
        .where(eq(customProjects.id, existingId));

      await Promise.all([
        db.delete(projectImages).where(eq(projectImages.projectId, existingId)),
        db.delete(projectSegments).where(eq(projectSegments.projectId, existingId)),
      ]);
    } else {
      const [inserted] = await db
        .insert(customProjects)
        .values({
          title: data.title,
          slug: data.slug,
          equipmentType: data.equipmentType,
          description: data.description,
          features: data.features,
          isPublished: data.isPublished,
        })
        .returning({ id: customProjects.id });
      projectId = inserted?.id;
    }

    if (!projectId) {
      return { ok: false, error: "Erro ao salvar projeto." };
    }

    if (data.images.length > 0) {
      await db.insert(projectImages).values(
        data.images.map((img, idx) => ({
          projectId: projectId!,
          url: img.url,
          alt: img.alt,
          sortOrder: idx,
        }))
      );
    }

    if (data.segmentIds.length > 0) {
      await db.insert(projectSegments).values(
        data.segmentIds.map((segmentId) => ({
          projectId: projectId!,
          segmentId,
        }))
      );
    }

    revalidateTag("projects");
    revalidatePath("/");
    revalidatePath("/projetos");
    revalidatePath("/admin");
    revalidatePath("/admin/projetos");
    return { ok: true };
  } catch {
    return { ok: false, error: "Erro ao salvar projeto sob medida." };
  }
}

export async function saveSiteSettingsAction(
  input: SiteSettingsInput
): Promise<ActionResult> {
  try {
    await requireAdminSession();
    const parsed = siteSettingsInputSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
    }

    const db = requireDb();
    const data = parsed.data;

    await db
      .insert(siteSettings)
      .values({
        id: 1,
        companyName: data.companyName,
        logoUrl: data.logoUrl || null,
        address: data.address,
        whatsapp: data.whatsapp,
        phone: data.phone,
        whatsappCatalogUrl: data.whatsappCatalogUrl || null,
        instagramUrl: data.instagramUrl || null,
        facebookUrl: data.facebookUrl || null,
        openingHours: data.openingHours || null,
        commercialNotes: data.commercialNotes || null,
        gtmId: data.gtmId || null,
        ga4Id: data.ga4Id || null,
        metaPixelId: data.metaPixelId || null,
        googleAdsId: data.googleAdsId || null,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: siteSettings.id,
        set: {
          companyName: data.companyName,
          logoUrl: data.logoUrl || null,
          address: data.address,
          whatsapp: data.whatsapp,
          phone: data.phone,
          whatsappCatalogUrl: data.whatsappCatalogUrl || null,
          instagramUrl: data.instagramUrl || null,
          facebookUrl: data.facebookUrl || null,
          openingHours: data.openingHours || null,
          commercialNotes: data.commercialNotes || null,
          gtmId: data.gtmId || null,
          ga4Id: data.ga4Id || null,
          metaPixelId: data.metaPixelId || null,
          googleAdsId: data.googleAdsId || null,
          updatedAt: new Date(),
        },
      });

    revalidateTag("settings");
    revalidatePath("/");
    revalidatePath("/contato");
    revalidatePath("/admin/configuracoes");
    return { ok: true };
  } catch {
    return { ok: false, error: "Erro ao salvar configurações." };
  }
}
