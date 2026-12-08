"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Menu, MessageCircle, Phone, X } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { buildGeneralQuoteWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { TrackedExternalLink } from "@/components/common/tracked-link";
import { useQuote } from "@/components/quote/quote-context";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Início" },
  { href: "/sob-medida", label: "Projetos sob medida" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/segmentos", label: "Segmentos" },
  { href: "/contato", label: "Loja e contato" },
];

export function SiteHeader({
  companyName = COMPANY.name,
  whatsapp = COMPANY.contact.whatsappDisplay,
}: {
  companyName?: string;
  whatsapp?: string;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, setIsOpen } = useQuote();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const quoteUrl = buildGeneralQuoteWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-white/95 backdrop-blur-xs">
      {/* Barra superior institucional discreta */}
      <div className="hidden border-b border-[#E2E8F0] bg-[#111827] text-xs text-[#E2E8F0] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="truncate">
            Loja física em Guaianases — Atendimento em {COMPANY.serviceArea}
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <TrackedExternalLink
              href={COMPANY.contact.phoneHref}
              eventName="click_phone"
              eventParams={{ cta_location: "header_topbar" }}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#94A3B8]" />
              {COMPANY.contact.phoneDisplay}
            </TrackedExternalLink>
            <TrackedExternalLink
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              eventName="click_whatsapp"
              eventParams={{ cta_location: "header_topbar", quote_type: "general" }}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp {whatsapp}
            </TrackedExternalLink>
          </div>
        </div>
      </div>

      {/* Navegação principal */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] rounded-sm"
          aria-label={`${companyName} — Página inicial`}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#111827] text-white font-display font-extrabold text-base tracking-tight">
            CN
          </div>
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-[#111827] sm:text-lg">
              Comércio Nina
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
              Equipamentos &amp; Inox
            </span>
          </div>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname?.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-sm transition-colors",
                  isActive
                    ? "bg-[#F1F5F9] text-[#111827] font-semibold"
                    : "text-[#475569] hover:text-[#111827] hover:bg-[#F8FAFC]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsOpen(true)}
            aria-label={`Abrir lista de orçamento (${totalCount} itens)`}
            className="relative"
          >
            <ClipboardList className="h-4 w-4" />
            <span className="hidden sm:inline">Lista</span>
            {totalCount > 0 ? (
              <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-[#15803D] px-1 text-[11px] font-bold text-white">
                {totalCount}
              </span>
            ) : null}
          </Button>

          <Button asChild variant="whatsapp" size="sm" className="hidden sm:inline-flex">
            <TrackedExternalLink
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              eventName="click_whatsapp"
              eventParams={{ cta_location: "header_cta", quote_type: "general" }}
            >
              <MessageCircle className="h-4 w-4" />
              Pedir orçamento
            </TrackedExternalLink>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#E2E8F0] bg-white px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-3 py-2.5 text-base font-medium rounded-sm",
                    isActive
                      ? "bg-[#F1F5F9] text-[#111827] font-semibold"
                      : "text-[#334155] hover:bg-[#F8FAFC]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-[#E2E8F0] pt-4">
            <Button asChild variant="whatsapp" size="lg" className="w-full">
              <TrackedExternalLink
                href={quoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="click_whatsapp"
                eventParams={{ cta_location: "mobile_menu", quote_type: "general" }}
              >
                <MessageCircle className="h-4 w-4" />
                Pedir orçamento no WhatsApp
              </TrackedExternalLink>
            </Button>
            <Button asChild variant="outline" size="default" className="w-full">
              <TrackedExternalLink
                href={COMPANY.contact.phoneHref}
                eventName="click_phone"
                eventParams={{ cta_location: "mobile_menu" }}
              >
                <Phone className="h-4 w-4" />
                Ligar: {COMPANY.contact.phoneDisplay}
              </TrackedExternalLink>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
