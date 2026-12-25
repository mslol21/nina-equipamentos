"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ExternalLink, MessageCircle, Search, SlidersHorizontal, X } from "lucide-react";
import type { PublicCategory, PublicProduct } from "@/db/queries";
import { COMPANY } from "@/lib/company";
import { buildCategoryWhatsAppUrl, buildGeneralQuoteWhatsAppUrl } from "@/lib/whatsapp";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProductCard } from "./product-card";
import { TrackedExternalLink } from "@/components/common/tracked-link";
import { trackEvent } from "@/lib/analytics";

interface CatalogBrowserProps {
  basePath: string;
  categories: PublicCategory[];
  activeCategorySlug?: string;
  activeCategoryName?: string;
  subcategories: string[];
  products: PublicProduct[];
  total: number;
  page: number;
  totalPages: number;
  initialQuery?: string;
  initialSubcategory?: string;
  initialSort?: string;
  initialFeatured?: boolean;
}

export function CatalogBrowser({
  basePath,
  categories,
  activeCategorySlug,
  activeCategoryName,
  subcategories,
  products,
  total,
  page,
  totalPages,
  initialQuery = "",
  initialSubcategory = "",
  initialSort = "relevance",
  initialFeatured = false,
}: CatalogBrowserProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(initialQuery);

  useEffect(() => {
    setSearchTerm(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    trackEvent("view_item_list", {
      category: activeCategoryName ?? "Catálogo geral",
      item_count: products.length,
    });
  }, [activeCategoryName, products.length]);

  const navigateWithParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams?.toString() ?? "");
    for (const [key, value] of Object.entries(updates)) {
      if (!value) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    if (!("page" in updates)) {
      next.delete("page");
    }
    const qs = next.toString();
    router.push(qs ? `${basePath}?${qs}` : basePath);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchTerm.trim();
    if (cleaned) {
      trackEvent("search", {
        search_term: cleaned,
        category: activeCategoryName,
      });
    }
    navigateWithParams({ q: cleaned || null });
  };

  const hasActiveFilters = Boolean(
    initialQuery || initialSubcategory || initialFeatured || initialSort !== "relevance"
  );

  const emptyWhatsAppUrl = activeCategoryName
    ? buildCategoryWhatsAppUrl(activeCategoryName)
    : buildGeneralQuoteWhatsAppUrl(initialQuery || undefined);

  return (
    <div className="space-y-6">
      {/* Barra de filtros e pesquisa */}
      <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-4 rounded-sm space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          <form onSubmit={handleSearchSubmit} className="flex gap-2 md:col-span-6">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <Input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar equipamento por nome..."
                aria-label="Buscar equipamento por nome"
                className="pl-9"
              />
            </div>
            <Button type="submit" variant="default">
              Buscar
            </Button>
          </form>

          <div className="flex flex-wrap items-center gap-2 md:col-span-6 md:justify-end">
            {subcategories.length > 0 ? (
              <select
                aria-label="Filtrar por subcategoria"
                value={initialSubcategory}
                onChange={(e) => navigateWithParams({ sub: e.target.value || null })}
                className="h-10 max-w-full rounded-sm border border-[#CBD5E1] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#111827]"
              >
                <option value="">Todas as subcategorias</option>
                {subcategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            ) : null}

            <select
              aria-label="Ordenar equipamentos"
              value={initialSort}
              onChange={(e) =>
                navigateWithParams({
                  sort: e.target.value === "relevance" ? null : e.target.value,
                })
              }
              className="h-10 max-w-full rounded-sm border border-[#CBD5E1] bg-white px-3 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#111827]"
            >
              <option value="relevance">Ordenar: Relevância</option>
              <option value="name_asc">Nome: A–Z</option>
              <option value="name_desc">Nome: Z–A</option>
              <option value="recent">Mais recentes</option>
            </select>

            <Button
              type="button"
              variant={initialFeatured ? "default" : "outline"}
              size="sm"
              onClick={() =>
                navigateWithParams({ destaque: initialFeatured ? null : "1" })
              }
              className="h-10"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Em destaque
            </Button>
          </div>
        </div>

        {/* Navegação rápida por categoria */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-3">
          <Link
            href="/catalogo"
            className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
              !activeCategorySlug
                ? "bg-[#111827] text-white"
                : "border border-[#CBD5E1] bg-white text-[#334155] hover:border-[#111827]"
            }`}
          >
            Todas as categorias
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/catalogo/${cat.slug}`}
              className={`rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeCategorySlug === cat.slug
                  ? "bg-[#111827] text-white"
                  : "border border-[#CBD5E1] bg-white text-[#334155] hover:border-[#111827]"
              }`}
            >
              {cat.name}
            </Link>
          ))}
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={() => router.push(basePath)}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] hover:text-[#111827] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              Limpar filtros
            </button>
          ) : null}
        </div>
      </div>

      {/* Resultado */}
      {products.length > 0 ? (
        <>
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <p>
              Exibindo <strong className="text-[#111827]">{products.length}</strong> de{" "}
              <strong className="text-[#111827]">{total}</strong> equipamentos
            </p>
            {totalPages > 1 ? (
              <p>
                Página {page} de {totalPages}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                ctaLocation="catalog_grid"
              />
            ))}
          </div>

          {totalPages > 1 ? (
            <nav
              aria-label="Paginação do catálogo"
              className="flex items-center justify-center gap-2 pt-4"
            >
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => navigateWithParams({ page: String(page - 1) })}
              >
                Anterior
              </Button>
              <span className="px-3 text-sm font-semibold text-[#111827]">
                {page} / {totalPages}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => navigateWithParams({ page: String(page + 1) })}
              >
                Próxima
              </Button>
            </nav>
          ) : null}
        </>
      ) : (
        <div className="border border-[#CBD5E1] bg-[#F8FAFC] p-8 rounded-sm text-center">
          <p className="font-display text-xl font-bold text-[#111827]">
            {hasActiveFilters
              ? "Nenhum equipamento encontrado com os filtros aplicados"
              : "Consulte disponibilidade desta linha pelo WhatsApp"}
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#475569]">
            {hasActiveFilters
              ? "Tente buscar por outro termo, limpar os filtros ou falar diretamente com nossa equipe para confirmar o equipamento desejado."
              : "Nosso catálogo online é atualizado continuamente pela equipe da Comércio Nina. Fale diretamente no WhatsApp ou acesse o catálogo oficial para consultar modelos disponíveis."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="whatsapp">
              <TrackedExternalLink
                href={emptyWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="click_whatsapp"
                eventParams={{
                  category: activeCategoryName ?? "Catálogo",
                  cta_location: "catalog_empty_state",
                  quote_type: "catalog_inquiry",
                }}
              >
                <MessageCircle className="h-4 w-4" />
                Consultar no WhatsApp
              </TrackedExternalLink>
            </Button>
            <Button asChild variant="outline">
              <TrackedExternalLink
                href={COMPANY.contact.whatsappCatalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="click_whatsapp"
                eventParams={{
                  cta_location: "catalog_empty_official",
                  quote_type: "official_catalog",
                }}
              >
                <ExternalLink className="h-4 w-4" />
                Catálogo oficial no WhatsApp
              </TrackedExternalLink>
            </Button>
            {hasActiveFilters ? (
              <Button type="button" variant="ghost" onClick={() => router.push(basePath)}>
                Limpar filtros
              </Button>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
