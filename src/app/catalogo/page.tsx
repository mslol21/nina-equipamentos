import React from "react";
import { INITIAL_CATEGORIES } from "@/lib/company";
import { getPublicCategories, queryPublicCatalog } from "@/db/queries";
import { buildItemListJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { JsonLd } from "@/components/common/json-ld";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";

export const metadata = buildPageMetadata({
  title: "Catálogo de Equipamentos Comerciais em SP | Nina Equipamentos",
  description:
    "Explore equipamentos comerciais para refrigeração, cocção, padaria, mercados e utilidades profissionais em Guaianases, São Paulo. Consulte valores pelo WhatsApp.",
  path: "/catalogo",
});

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    sub?: string;
    sort?: string;
    destaque?: string;
    page?: string;
  }>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page) > 0 ? Number(sp.page) : 1;
  const sort =
    sp.sort === "name_asc" || sp.sort === "name_desc" || sp.sort === "recent"
      ? sp.sort
      : "relevance";
  const featuredOnly = sp.destaque === "1";

  const [categories, result] = await Promise.all([
    getPublicCategories(),
    queryPublicCatalog({
      query: sp.q,
      subcategory: sp.sub,
      sort,
      featuredOnly,
      page,
    }),
  ]);

  return (
    <div className="bg-white py-12">
      <JsonLd
        data={buildItemListJsonLd({
          name: "Categorias do catálogo Comércio Nina Equipamentos",
          items: INITIAL_CATEGORIES.map((c) => ({
            name: c.name,
            href: `/catalogo/${c.slug}`,
          })),
        })}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Início", href: "/" },
            { name: "Catálogo", href: "/catalogo" },
          ]}
        />

        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
            Vitrine comercial
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Catálogo de equipamentos profissionais
          </h1>
          <p className="mt-2 text-base text-[#475569]">
            Pesquise por nome, filtre por categoria ou adicione itens à sua lista de orçamento para consultar valores e disponibilidade pelo WhatsApp.
          </p>
        </div>

        <CatalogBrowser
          basePath="/catalogo"
          categories={categories}
          subcategories={result.subcategories}
          products={result.items}
          total={result.total}
          page={result.page}
          totalPages={result.totalPages}
          initialQuery={sp.q ?? ""}
          initialSubcategory={sp.sub ?? ""}
          initialSort={sort}
          initialFeatured={featuredOnly}
        />
      </div>
    </div>
  );
}
