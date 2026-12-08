import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getPublicSiteSettings } from "@/db/queries";
import { SettingsManager } from "@/components/admin/settings-manager";

export const dynamic = "force-dynamic";

export default async function AdminConfiguracoesPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const settings = await getPublicSiteSettings();
  return <SettingsManager initialSettings={settings} />;
}
