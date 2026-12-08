import React from "react";
import { redirect } from "next/navigation";
import { asc, desc } from "drizzle-orm";
import { getAdminSession } from "@/lib/auth";
import { getDb } from "@/db";
import {
  customProjects,
  projectImages,
  projectSegments,
  segments,
} from "@/db/schema";
import {
  ProjectsManager,
  type AdminProjectRow,
} from "@/components/admin/projects-manager";

export const dynamic = "force-dynamic";

export default async function AdminProjetosPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const db = getDb();
  if (!db) {
    return (
      <div className="rounded-sm border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        Configure <code>DATABASE_URL</code> para gerenciar projetos sob medida.
      </div>
    );
  }

  const [projRows, imgRows, segRows, projSegRows] = await Promise.all([
    db.select().from(customProjects).orderBy(desc(customProjects.updatedAt)),
    db.select().from(projectImages).orderBy(asc(projectImages.sortOrder)),
    db.select().from(segments).orderBy(asc(segments.sortOrder)),
    db.select().from(projectSegments),
  ]);

  const hydrated: AdminProjectRow[] = projRows.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    equipmentType: p.equipmentType,
    description: p.description,
    features: Array.isArray(p.features) ? p.features : [],
    isPublished: p.isPublished,
    images: imgRows
      .filter((i) => i.projectId === p.id)
      .map((i) => ({ url: i.url, alt: i.alt, sortOrder: i.sortOrder })),
    segmentIds: projSegRows
      .filter((ps) => ps.projectId === p.id)
      .map((ps) => ps.segmentId),
  }));

  return (
    <ProjectsManager
      initialProjects={hydrated}
      segments={segRows.map((s) => ({ id: s.id, name: s.name }))}
    />
  );
}
