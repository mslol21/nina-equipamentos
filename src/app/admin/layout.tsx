import React from "react";
import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/admin-shell";

export const metadata: Metadata = {
  title: "Administração | Nina Equipamentos",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) {
    return <>{children}</>;
  }
  return (
    <AdminShell userName={session.name} userEmail={session.email}>
      {children}
    </AdminShell>
  );
}
