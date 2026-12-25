import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublicProductBySlug, getRelatedProducts } from "@/db/queries";
import { buildPageMetadata, buildProductJsonLd } from "@/lib/seo";
import { formatAvailabilityLabel } from "@/lib/utils";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { JsonLd } from "@/components/common/json-ld";
import { Badge } from "@/components/ui/badge";
import {
  ProductDetailActions,
  ProductDetailGallery,
} from "@/components/catalog/product-detail-actions";
import { ProductCard } from "@/components/catalog/product-card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);
  if (!product) return {};

  return buildPageMetadata({
    title: product.seoTitle || `${product.name} | Nina Equipamentos`,
    description: product.seoDescription || product.shortDescription,
    path: `/produto/${product.slug}`,
    ogImage: product.images[0]?.url,
    noIndex: product.isIllustrative,
  });
}

export default async function ProdutoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const related = await getRelatedProducts(product.id, product.category.id, 4);
  const availabilityLabel = formatAvailabilityLabel(product.availability);

  return (
    <div className="bg-white py-10">
      {!product.isIllustrative && <JsonLd data={buildProductJsonLd(product)} />}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Início", href: "/" },
            { name: "Catálogo", href: "/catalogo" },
            {
              name: product.category.name,
              href: `/catalogo/${product.category.slug}`,
            },
            { name: product.name, href: `/produto/${product.slug}` },
          ]}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProductDetailGallery product={product} />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{product.category.name}</Badge>
              {product.subcategory ? (
                <Badge variant="outline">{product.subcategory}</Badge>
              ) : null}
              {product.isIllustrative ? (
                <Badge variant="outline">Modelo ilustrativo; confirme fotos e especificações</Badge>
              ) : availabilityLabel ? (
                <Badge variant="success">{availabilityLabel}</Badge>
              ) : null}
            </div>

            <h1 className="font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
              {product.name}
            </h1>

            <p className="text-base leading-relaxed text-[#475569]">
              {product.shortDescription}
            </p>

            <ProductDetailActions product={product} />

            <div className="border-t border-[#E2E8F0] pt-5">
              <h2 className="font-display text-lg font-bold text-[#111827]">
                Descrição comercial
              </h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#334155]">
                {product.description}
              </p>
            </div>

            {product.specifications.length > 0 ? (
              <div className="border-t border-[#E2E8F0] pt-5">
                <h2 className="font-display text-lg font-bold text-[#111827]">
                  Especificações técnicas
                </h2>
                <dl className="mt-3 divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-sm">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.id}
                      className="grid grid-cols-3 gap-4 px-4 py-2.5 text-sm odd:bg-[#F8FAFC]"
                    >
                      <dt className="font-medium text-[#64748B]">{spec.label}</dt>
                      <dd className="col-span-2 font-semibold text-[#111827]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {product.segments.length > 0 ? (
              <div className="border-t border-[#E2E8F0] pt-5">
                <h2 className="font-display text-lg font-bold text-[#111827]">
                  Aplicações recomendadas
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.segments.map((seg) => (
                    <Link
                      key={seg.id}
                      href={`/segmentos/${seg.slug}`}
                      className="rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#111827] transition-colors"
                    >
                      {seg.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-16 border-t border-[#E2E8F0] pt-12">
            <h2 className="font-display text-2xl font-bold text-[#111827]">
              Produtos relacionados
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  ctaLocation="product_related"
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
