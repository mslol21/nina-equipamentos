import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Store } from "lucide-react";
import { SEGMENTS } from "@/lib/company";
import { buildGeneralQuoteWhatsAppUrl } from "@/lib/whatsapp";
import { buildItemListJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { JsonLd } from "@/components/common/json-ld";
import { Button } from "@/components/ui/button";
import { TrackedExternalLink } from "@/components/common/tracked-link";

export const metadata = buildPageMetadata({
  title: "Segmentos Atendidos — Equipamentos Comerciais em SP | Nina Equipamentos",
  description:
    "Equipamentos comerciais e projetos sob medida para padarias, hamburguerias, mercados, restaurantes, pizzarias, bares e conveniências em São Paulo e Grande SP.",
  path: "/segmentos",
});

export default function SegmentosPage() {
  return (
    <div className="bg-white py-12">
      <JsonLd
        data={buildItemListJsonLd({
          name: "Segmentos atendidos pela Comércio Nina Equipamentos",
          items: SEGMENTS.map((s) => ({
            name: s.name,
            href: `/segmentos/${s.slug}`,
          })),
        })}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Início", href: "/" },
            { name: "Segmentos", href: "/segmentos" },
          ]}
        />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
            Atendimento especializado
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Segmentos atendidos em São Paulo e Grande SP
          </h1>
          <p className="text-base leading-relaxed text-[#475569]">
            Selecione o perfil do seu estabelecimento para conferir os equipamentos comerciais e soluções em aço inox sob medida mais indicados para a sua operação.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SEGMENTS.map((segment) => (
            <article
              key={segment.slug}
              className="flex flex-col border border-[#E2E8F0] bg-white p-6 rounded-sm hover:border-[#111827] transition-colors"
            >
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#F8FAFC] border border-[#E2E8F0] text-[#111827]">
                <Store className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#111827]">
                <Link href={`/segmentos/${segment.slug}`} className="hover:text-[#15803D]">
                  {segment.name}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {segment.description}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-[#F1F5F9] pt-4 text-xs text-[#334155]">
                {segment.typicalEquipment.slice(0, 4).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/segmentos/${segment.slug}`}>
                    Ver soluções
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
                <Button asChild variant="whatsapp" size="sm">
                  <TrackedExternalLink
                    href={buildGeneralQuoteWhatsAppUrl(`equipamentos para ${segment.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_whatsapp"
                    eventParams={{
                      segment: segment.name,
                      cta_location: "segments_list",
                      quote_type: "segment",
                    }}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Orçamento
                  </TrackedExternalLink>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
