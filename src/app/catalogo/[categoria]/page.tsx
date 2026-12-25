import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { INITIAL_CATEGORIES } from "@/lib/company";
import { getPublicCategories, queryPublicCatalog } from "@/db/queries";
import { buildItemListJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { JsonLd } from "@/components/common/json-ld";
import { Badge } from "@/components/ui/badge";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";

export function generateStaticParams() {
  return INITIAL_CATEGORIES.map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;
  const staticCat = INITIAL_CATEGORIES.find((c) => c.slug === categoria);
  if (staticCat) {
    return buildPageMetadata({
      title: staticCat.seoTitle,
      description: staticCat.seoDescription,
      path: `/catalogo/${staticCat.slug}`,
      ogImage: staticCat.image,
    });
  }
  const dbCategories = await getPublicCategories();
  const dbCat = dbCategories.find((c) => c.slug === categoria);
  if (!dbCat) return {};
  return buildPageMetadata({
    title: dbCat.seoTitle || `${dbCat.name} | Nina Equipamentos`,
    description:
      dbCat.seoDescription ||
      dbCat.description ||
      `Equipamentos de ${dbCat.name} na Comércio Nina Equipamentos em São Paulo.`,
    path: `/catalogo/${dbCat.slug}`,
    ogImage: dbCat.imageUrl ?? undefined,
  });
}

export default async function CatalogoCategoriaPage({
  params,
  searchParams,
}: {
  params: Promise<{ categoria: string }>;
  searchParams: Promise<{
    q?: string;
    sub?: string;
    sort?: string;
    destaque?: string;
    page?: string;
  }>;
}) {
  const [{ categoria }, sp, categories] = await Promise.all([
    params,
    searchParams,
    getPublicCategories(),
  ]);

  const staticCat = INITIAL_CATEGORIES.find((c) => c.slug === categoria);
  const dbCat = categories.find((c) => c.slug === categoria);

  if (!staticCat && !dbCat) {
    notFound();
  }

  const categoryName = dbCat?.name ?? staticCat!.name;
  const categoryDesc = dbCat?.description || staticCat?.description || "";
  const page = Number(sp.page) > 0 ? Number(sp.page) : 1;
  const sort =
    sp.sort === "name_asc" || sp.sort === "name_desc" || sp.sort === "recent"
      ? sp.sort
      : "relevance";
  const featuredOnly = sp.destaque === "1";

  const result = await queryPublicCatalog({
    categorySlug: categoria,
    query: sp.q,
    subcategory: sp.sub,
    sort,
    featuredOnly,
    page,
  });

  const mergedSubcategories = Array.from(
    new Set([...(staticCat?.subcategories ?? []), ...result.subcategories])
  );

  return (
    <div className="bg-white py-12">
      {result.items.length > 0 ? (
        <JsonLd
          data={buildItemListJsonLd({
            name: categoryName,
            items: result.items.filter((p) => !p.isIllustrative).map((p) => ({
              name: p.name,
              href: `/produto/${p.slug}`,
            })),
          })}
        />
      ) : null}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Início", href: "/" },
            { name: "Catálogo", href: "/catalogo" },
            { name: categoryName, href: `/catalogo/${categoria}` },
          ]}
        />

        <div className="mb-8 max-w-3xl space-y-3">
          <h1 className="font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
            {categoryName}
          </h1>
          <p className="text-base leading-relaxed text-[#475569]">{categoryDesc}</p>

          {staticCat?.subcategories && staticCat.subcategories.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {staticCat.subcategories.map((sub) => (
                <Badge key={sub} variant="secondary">
                  {sub}
                </Badge>
              ))}
            </div>
          ) : null}
        </div>

        <CatalogBrowser
          basePath={`/catalogo/${categoria}`}
          categories={categories}
          activeCategorySlug={categoria}
          activeCategoryName={categoryName}
          subcategories={mergedSubcategories}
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
