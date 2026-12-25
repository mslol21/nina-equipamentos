import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, MessageCircle, Ruler } from "lucide-react";
import { CUSTOM_SOLUTIONS, INITIAL_CATEGORIES, SEGMENTS } from "@/lib/company";
import { buildGeneralQuoteWhatsAppUrl } from "@/lib/whatsapp";
import { buildPageMetadata } from "@/lib/seo";
import { queryPublicCatalog } from "@/db/queries";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { Button } from "@/components/ui/button";
import { TrackedExternalLink } from "@/components/common/tracked-link";
import { ProductCard } from "@/components/catalog/product-card";

export function generateStaticParams() {
  return SEGMENTS.map((seg) => ({ slug: seg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const segment = SEGMENTS.find((s) => s.slug === slug);
  if (!segment) return {};
  return buildPageMetadata({
    title: segment.seoTitle,
    description: segment.seoDescription,
    path: `/segmentos/${segment.slug}`,
  });
}

export default async function SegmentoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const segment = SEGMENTS.find((s) => s.slug === slug);
  if (!segment) notFound();

  const catalogResult = await queryPublicCatalog({ segmentSlug: segment.slug, pageSize: 8 });
  const relatedCategories = INITIAL_CATEGORIES.filter((c) =>
    segment.recommendedCategories.includes(c.slug)
  );
  const relatedCustom = CUSTOM_SOLUTIONS.filter((s) =>
    segment.recommendedCustomSolutions.includes(s.slug)
  );

  const whatsappUrl = buildGeneralQuoteWhatsAppUrl(`equipamentos para ${segment.name}`);

  return (
    <div className="bg-white">
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Início", href: "/" },
              { name: "Segmentos", href: "/segmentos" },
              { name: segment.name, href: `/segmentos/${segment.slug}` },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#15803D]">
              Soluções por segmento
            </p>
            <h1 className="font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
              Equipamentos para {segment.name}
            </h1>
            <p className="text-base leading-relaxed text-[#475569]">
              {segment.description}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild variant="whatsapp" size="lg">
                <TrackedExternalLink
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_whatsapp"
                  eventParams={{
                    segment: segment.name,
                    cta_location: "segment_detail_hero",
                    quote_type: "segment",
                  }}
                >
                  <MessageCircle className="h-4 w-4" />
                  Solicitar orçamento para {segment.name}
                </TrackedExternalLink>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/catalogo">Explorar catálogo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Principais equipamentos do segmento */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-[#111827]">
                Equipamentos mais utilizados em {segment.name.toLowerCase()}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
                {segment.typicalEquipment.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 rounded-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#111827]">
                  Fabricação sob medida recomendada
                </h2>
                <div className="mt-4 grid gap-3">
                  {relatedCustom.map((sol) => (
                    <Link
                      key={sol.slug}
                      href={`/sob-medida/${sol.slug}`}
                      className="group flex items-start justify-between gap-4 border border-[#E2E8F0] bg-white p-4 rounded-sm hover:border-[#111827] transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                        <div>
                          <p className="font-display text-base font-bold text-[#111827] group-hover:text-[#15803D]">
                            {sol.shortTitle}
                          </p>
                          <p className="mt-0.5 text-xs text-[#475569]">{sol.summary}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#64748B]" />
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-[#111827]">
                  Categorias relacionadas no catálogo
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {relatedCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/catalogo/${cat.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#111827] hover:border-[#111827]"
                    >
                      {cat.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {catalogResult.items.length > 0 ? (
            <div className="border-t border-[#E2E8F0] pt-12">
              <h2 className="font-display text-2xl font-bold text-[#111827]">
                Equipamentos cadastrados para {segment.name}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {catalogResult.items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    ctaLocation={`segment_${segment.slug}`}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
