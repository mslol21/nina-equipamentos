import React from "react";
import { redirect } from "next/navigation";
import { asc } from "drizzle-orm";
import { getAdminSession } from "@/lib/auth";
import { getDb } from "@/db";
import { categories } from "@/db/schema";
import { CategoriesManager } from "@/components/admin/categories-manager";

export const dynamic = "force-dynamic";

export default async function AdminCategoriasPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const db = getDb();
  if (!db) {
    return (
      <div className="rounded-sm border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        Configure <code>DATABASE_URL</code> para gerenciar categorias.
      </div>
    );
  }

  const rows = await db
    .select()
    .from(categories)
    .orderBy(asc(categories.sortOrder), asc(categories.name));

  return <CategoriesManager initialCategories={rows} />;
}
