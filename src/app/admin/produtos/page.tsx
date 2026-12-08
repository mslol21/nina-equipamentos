import React from "react";
import { redirect } from "next/navigation";
import { asc, desc, eq } from "drizzle-orm";
import { getAdminSession } from "@/lib/auth";
import { getDb } from "@/db";
import {
  categories,
  productImages,
  products,
  productSegments,
  productSpecifications,
  segments,
} from "@/db/schema";
import {
  ProductsManager,
  type AdminProductRow,
} from "@/components/admin/products-manager";

export const dynamic = "force-dynamic";

export default async function AdminProdutosPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const db = getDb();
  if (!db) {
    return (
      <div className="rounded-sm border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        Configure <code>DATABASE_URL</code> para gerenciar produtos.
      </div>
    );
  }

  const [catRows, segRows, prodRows, imgRows, specRows, prodSegRows] =
    await Promise.all([
      db.select().from(categories).orderBy(asc(categories.sortOrder), asc(categories.name)),
      db.select().from(segments).orderBy(asc(segments.sortOrder)),
      db
        .select()
        .from(products)
        .where(eq(products.isArchived, false))
        .orderBy(desc(products.updatedAt)),
      db.select().from(productImages).orderBy(asc(productImages.sortOrder)),
      db
        .select()
        .from(productSpecifications)
        .orderBy(asc(productSpecifications.sortOrder)),
      db.select().from(productSegments),
    ]);

  const catMap = new Map(catRows.map((c) => [c.id, c.name]));

  const hydrated: AdminProductRow[] = prodRows.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    categoryId: p.categoryId,
    categoryName: catMap.get(p.categoryId) ?? "—",
    subcategory: p.subcategory,
    shortDescription: p.shortDescription,
    description: p.description,
    availability: p.availability,
    isFeatured: p.isFeatured,
    isPublished: p.isPublished,
    isArchived: p.isArchived,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    images: imgRows
      .filter((i) => i.productId === p.id)
      .map((i) => ({ url: i.url, alt: i.alt, sortOrder: i.sortOrder })),
    specifications: specRows
      .filter((s) => s.productId === p.id)
      .map((s) => ({ label: s.label, value: s.value })),
    segmentIds: prodSegRows
      .filter((ps) => ps.productId === p.id)
      .map((ps) => ps.segmentId),
  }));

  return (
    <ProductsManager
      initialProducts={hydrated}
      categories={catRows.map((c) => ({ id: c.id, name: c.name }))}
      segments={segRows.map((s) => ({ id: s.id, name: s.name }))}
    />
  );
}
