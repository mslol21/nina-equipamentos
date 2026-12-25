import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MessageCircle, Ruler } from "lucide-react";
import { CUSTOM_SOLUTIONS } from "@/lib/company";
import { buildCustomProjectWhatsAppUrl } from "@/lib/whatsapp";
import {
  buildItemListJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { JsonLd } from "@/components/common/json-ld";
import { Button } from "@/components/ui/button";
import { TrackedExternalLink } from "@/components/common/tracked-link";

export const metadata = buildPageMetadata({
  title: "Fabricação Sob Medida em Aço Inox e Vitrines | Nina Equipamentos",
  description:
    "Fabricação sob encomenda de vitrines refrigeradas, vitrines secas, estufas, coifas industriais, mesas, bancadas e pias em aço inox em Guaianases, São Paulo.",
  path: "/sob-medida",
  ogImage: "/images/equipamentos/sob-medida-projeto-3d.jpg",
});

export default function SobMedidaPage() {
  const whatsappUrl = buildCustomProjectWhatsAppUrl("equipamento comercial");

  return (
    <div className="bg-white">
      <JsonLd
        data={[
          buildServiceJsonLd({
            name: "Fabricação de Equipamentos Comerciais Sob Medida",
            description:
              "Desenvolvimento sob encomenda de vitrines refrigeradas, vitrines secas, estufas, coifas industriais, mesas, bancadas e pias em aço inox.",
            path: "/sob-medida",
          }),
          buildItemListJsonLd({
            name: "Linhas de fabricação sob medida",
            items: CUSTOM_SOLUTIONS.map((s) => ({
              name: s.title,
              href: `/sob-medida/${s.slug}`,
            })),
          }),
        ]}
      />

      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Início", href: "/" },
              { name: "Projetos sob medida", href: "/sob-medida" },
            ]}
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#15803D]">
                Fabricação própria sob encomenda
              </p>
              <h1 className="font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
                Projetos sob medida em aço inox e exposição comercial
              </h1>
              <p className="text-base leading-relaxed text-[#475569]">
                Quando o equipamento padrão não aproveita bem o espaço da sua cozinha ou do seu balcão, fabricamos sob medida de acordo com a planta e o fluxo operacional do seu negócio.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="whatsapp" size="lg">
                  <TrackedExternalLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_whatsapp"
                    eventParams={{
                      cta_location: "sob_medida_hero",
                      quote_type: "custom_project",
                    }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enviar medidas no WhatsApp
                  </TrackedExternalLink>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/projetos">Ver portfólio de projetos</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#CBD5E1] bg-white">
                <Image
                  src="/images/equipamentos/sob-medida-projeto-3d.jpg"
                  alt="Projeto sob medida de vitrines e mobiliário comercial em aço inox"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-[#475569]">Imagem ilustrativa de referência.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#111827] sm:text-3xl">
            Linhas fabricadas sob encomenda
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CUSTOM_SOLUTIONS.map((solution) => (
              <article
                key={solution.slug}
                className="flex flex-col border border-[#E2E8F0] bg-white p-6 rounded-sm"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#111827] text-white">
                  <Ruler className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#111827]">
                  <Link
                    href={`/sob-medida/${solution.slug}`}
                    className="hover:text-[#15803D] transition-colors"
                  >
                    {solution.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {solution.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#F1F5F9] pt-4 text-sm text-[#334155]">
                  {solution.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/sob-medida/${solution.slug}`}>
                      Ver detalhes
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                  <Button asChild variant="whatsapp" size="sm">
                    <TrackedExternalLink
                      href={buildCustomProjectWhatsAppUrl(solution.quoteType)}
                      target="_blank"
                      rel="noopener noreferrer"
                      eventName="click_whatsapp"
                      eventParams={{
                        category: solution.shortTitle,
                        cta_location: "sob_medida_list",
                        quote_type: "custom_project",
                      }}
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Solicitar orçamento
                    </TrackedExternalLink>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
