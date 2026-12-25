import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, ClipboardCheck, MessageCircle } from "lucide-react";
import { CUSTOM_SOLUTIONS } from "@/lib/company";
import { buildCustomProjectWhatsAppUrl } from "@/lib/whatsapp";
import { buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { JsonLd } from "@/components/common/json-ld";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrackedExternalLink } from "@/components/common/tracked-link";

export function generateStaticParams() {
  return CUSTOM_SOLUTIONS.map((sol) => ({ slug: sol.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = CUSTOM_SOLUTIONS.find((s) => s.slug === slug);
  if (!solution) return {};
  return buildPageMetadata({
    title: solution.seoTitle,
    description: solution.seoDescription,
    path: `/sob-medida/${solution.slug}`,
    ogImage: solution.image,
  });
}

export default async function SobMedidaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = CUSTOM_SOLUTIONS.find((s) => s.slug === slug);
  if (!solution) notFound();

  const whatsappUrl = buildCustomProjectWhatsAppUrl(solution.quoteType);
  const otherSolutions = CUSTOM_SOLUTIONS.filter((s) => s.slug !== solution.slug);

  return (
    <div className="bg-white">
      <JsonLd
        data={buildServiceJsonLd({
          name: solution.title,
          description: solution.description,
          path: `/sob-medida/${solution.slug}`,
        })}
      />

      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Início", href: "/" },
              { name: "Projetos sob medida", href: "/sob-medida" },
              { name: solution.shortTitle, href: `/sob-medida/${solution.slug}` },
            ]}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="default">Fabricação sob encomenda</Badge>
              <h1 className="font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
                {solution.title}
              </h1>
              <p className="text-base leading-relaxed text-[#475569]">
                {solution.description}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="whatsapp" size="lg">
                  <TrackedExternalLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_whatsapp"
                    eventParams={{
                      category: solution.shortTitle,
                      cta_location: "sob_medida_detail_hero",
                      quote_type: "custom_project",
                    }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Solicitar orçamento de {solution.quoteType}
                  </TrackedExternalLink>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contato">Falar com a loja física</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#CBD5E1] bg-white">
                <Image
                  src={solution.image}
                  alt={solution.title}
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
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#111827]">
                Diferenciais do projeto sob medida
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#334155]">
                {solution.highlights.map((item, idx) => (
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

            <div>
              <h2 className="font-display text-2xl font-bold text-[#111827]">
                Estabelecimentos que utilizam esta solução
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {solution.recommendedFor.map((seg) => (
                  <Badge key={seg} variant="secondary" className="px-3 py-1.5 text-sm">
                    {seg}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-[#CBD5E1] bg-[#F8FAFC] p-6 rounded-sm">
              <div className="flex items-center gap-2 text-[#111827]">
                <ClipboardCheck className="h-5 w-5 text-[#15803D]" />
                <h2 className="font-display text-xl font-bold">
                  O que enviar para agilizar seu orçamento
                </h2>
              </div>
              <p className="mt-2 text-sm text-[#475569]">
                Não precisa de planta técnica pronta. Envie pelo WhatsApp as informações abaixo que nossa equipe orienta você:
              </p>
              <ol className="mt-4 space-y-2.5 text-sm text-[#334155]">
                {solution.infoToSend.map((info, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#111827] text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span>{info}</span>
                  </li>
                ))}
              </ol>

              <Button asChild variant="whatsapp" size="lg" className="mt-6 w-full">
                <TrackedExternalLink
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_whatsapp"
                  eventParams={{
                    category: solution.shortTitle,
                    cta_location: "sob_medida_checklist",
                    quote_type: "custom_project",
                  }}
                >
                  <MessageCircle className="h-4 w-4" />
                  Enviar informações pelo WhatsApp
                </TrackedExternalLink>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#111827]">
            Outras linhas de fabricação sob medida
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherSolutions.map((other) => (
              <Link
                key={other.slug}
                href={`/sob-medida/${other.slug}`}
                className="group flex flex-col justify-between border border-[#E2E8F0] bg-white p-5 rounded-sm hover:border-[#111827] transition-colors"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#111827] group-hover:text-[#15803D]">
                    {other.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569]">{other.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#111827]">
                  Ver solução
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
