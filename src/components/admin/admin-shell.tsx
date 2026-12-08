"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  Tags,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ENTRIES = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/produtos", label: "Produtos", icon: Package },
  { href: "/admin/categorias", label: "Categorias", icon: Tags },
  { href: "/admin/projetos", label: "Projetos sob medida", icon: FolderKanban },
  { href: "/admin/configuracoes", label: "Configurações", icon: Settings },
];

export function AdminShell({
  userName,
  userEmail,
  children,
}: {
  userName: string;
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">
      <div className="flex items-center justify-between bg-[#111827] px-4 py-3 text-white lg:hidden">
        <div>
          <p className="font-display text-base font-bold">Nina Admin</p>
          <p className="text-[11px] text-[#94A3B8]">{userName}</p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="text-white hover:bg-[#1E293B]"
          aria-label="Menu do painel"
        >
          {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      <aside
        className={cn(
          "w-full shrink-0 bg-[#111827] text-white lg:block lg:w-64",
          drawerOpen ? "block" : "hidden"
        )}
      >
        <div className="hidden border-b border-[#1E293B] p-5 lg:block">
          <p className="font-display text-lg font-bold">Comércio Nina</p>
          <p className="text-xs text-[#94A3B8]">Gestão de catálogo</p>
        </div>

        <nav aria-label="Seções administrativas" className="p-3 space-y-1">
          {NAV_ENTRIES.map((entry) => {
            const Icon = entry.icon;
            const isCurrent =
              entry.href === "/admin"
                ? pathname === "/admin"
                : pathname?.startsWith(entry.href);
            return (
              <Link
                key={entry.href}
                href={entry.href}
                onClick={() => setDrawerOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                  isCurrent
                    ? "bg-[#15803D] text-white font-semibold"
                    : "text-[#CBD5E1] hover:bg-[#1E293B] hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{entry.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#1E293B] p-4 space-y-3">
          <div className="text-xs">
            <p className="font-semibold text-white truncate">{userName}</p>
            <p className="text-[#94A3B8] truncate">{userEmail}</p>
          </div>
          <div className="flex gap-2">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="flex-1 border-[#334155] bg-transparent text-white hover:bg-[#1E293B] hover:text-white"
            >
              <Link href="/" target="_blank">
                Abrir loja
              </Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={signOut}
              className="text-[#CBD5E1] hover:bg-[#1E293B] hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </aside>

      <div className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </div>
    </div>
  );
}
