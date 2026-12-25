import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";
import {
  COMPANY,
  CUSTOM_SOLUTIONS,
  HOME_FAQS,
  INITIAL_CATEGORIES,
  SEGMENTS,
} from "@/lib/company";
import {
  buildCustomProjectWhatsAppUrl,
  buildGeneralQuoteWhatsAppUrl,
} from "@/lib/whatsapp";
import {
  buildFaqJsonLd,
  buildLocalBusinessJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { getFeaturedProducts, getPublishedProjects } from "@/db/queries";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrackedExternalLink } from "@/components/common/tracked-link";
import { LazyGoogleMap } from "@/components/common/lazy-google-map";
import { MotionReveal } from "@/components/common/motion-reveal";
import { JsonLd } from "@/components/common/json-ld";
import { ProductCard } from "@/components/catalog/product-card";
import { ProjectGallery } from "@/components/projects/project-gallery";

export const metadata = buildPageMetadata({
  title: COMPANY.seo.defaultTitle,
  description: COMPANY.seo.defaultDescription,
  path: "/",
});

export default async function HomePage() {
  const [featuredProducts, publishedProjects] = await Promise.all([
    getFeaturedProducts(8),
    getPublishedProjects(6),
  ]);

  const heroWhatsAppUrl = buildGeneralQuoteWhatsAppUrl();
  const customWhatsAppUrl = buildCustomProjectWhatsAppUrl("equipamento em aço inox");

  return (
    <>
      <JsonLd data={[buildLocalBusinessJsonLd(), buildFaqJsonLd(HOME_FAQS)]} />

      {/* 8.2 Hero Section */}
      <section className="relative border-b border-[#E2E8F0] bg-[#111827] text-white overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-sm border border-[#334155] bg-[#1E293B] px-3 py-1.5 text-xs font-semibold tracking-wide text-[#E2E8F0]">
              <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>Loja física em Guaianases — Atendimento em São Paulo e Grande SP.</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              Equipamentos comerciais e projetos sob medida para o seu negócio.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              A Comércio Nina Equipamentos, em Guaianases, São Paulo, fabrica vitrines refrigeradas, coifas, mesas, bancadas e pias em aço inox sob encomenda. Conheça também nossa linha de equipamentos para padarias, mercados, restaurantes e cozinhas profissionais.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Button asChild variant="whatsapp" size="lg" className="w-full sm:w-auto">
                <TrackedExternalLink
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_whatsapp"
                  eventParams={{ cta_location: "hero_primary", quote_type: "general" }}
                >
                  <MessageCircle className="h-5 w-5" />
                  Solicitar orçamento no WhatsApp
                </TrackedExternalLink>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full border-[#475569] bg-transparent text-white hover:bg-[#1E293B] hover:text-white sm:w-auto"
              >
                <Link href="/catalogo">
                  Explorar catálogo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <ul className="grid grid-cols-1 gap-2.5 border-t border-[#1E293B] pt-6 text-sm text-[#CBD5E1] sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <Ruler className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Fabricação sob medida</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Atendimento personalizado</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Consulte opções de parcelamento</span>
              </li>
              <li className="flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Retirada na loja ou entrega a combinar</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#334155] bg-[#1E293B] p-4 rounded-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#334155] bg-[#0F172A]">
                <Image
                  src="/images/equipamentos/hero-inox.jpg"
                  alt="Referência ilustrativa de balcão e pia em aço inox sob medida"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-xs text-[#CBD5E1]">Imagem ilustrativa de referência.</p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="border border-[#334155] bg-[#0F172A]/70 p-3 rounded-sm">
                  <p className="font-semibold text-white">Projetos Sob Medida</p>
                  <p className="mt-0.5 text-[#94A3B8]">
                    Vitrines, coifas, mesas, bancadas e pias em inox
                  </p>
                </div>
                <div className="border border-[#334155] bg-[#0F172A]/70 p-3 rounded-sm">
                  <p className="font-semibold text-white">Atendimento Direto</p>
                  <p className="mt-0.5 text-[#94A3B8]">
                    Guaianases, São Paulo e Grande SP
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8.3 Navegação por categorias */}
      <section className="border-b border-[#E2E8F0] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
                Linha comercial
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#111827]">
                Navegue por categoria de equipamento
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#15803D]"
            >
              Ver catálogo completo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="mt-3 text-xs text-[#475569]">Imagens de referência das categorias; consulte os modelos atuais.</p>
          <MotionReveal className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INITIAL_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/catalogo/${category.slug}`}
                className="group flex flex-col border border-[#E2E8F0] bg-white rounded-sm transition-colors hover:border-[#111827] overflow-hidden"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-[#111827] group-hover:text-[#15803D] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {category.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold uppercase tracking-wider text-[#111827]">
                    Ver categoria
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* 8.4 Fabricação sob medida */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-4">
              <Badge variant="default">Diferencial industrial</Badge>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#111827]">
                Seu negócio precisa de medidas exatas? Fabricamos sob encomenda.
              </h2>
              <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                Desenvolvemos soluções adaptadas ao espaço e às necessidades da sua operação, valorizando aproveitamento, funcionalidade e acabamento profissional. As imagens ao lado são ilustrativas de referência.
              </p>
              <div className="pt-2 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                <Button asChild variant="whatsapp" size="lg">
                  <TrackedExternalLink
                    href={customWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_whatsapp"
                    eventParams={{
                      cta_location: "home_custom_section",
                      quote_type: "custom_project",
                    }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Envie suas medidas e solicite um orçamento
                  </TrackedExternalLink>
                </Button>
                <Button asChild variant="outline" size="default">
                  <Link href="/sob-medida">Conhecer fabricação sob medida</Link>
                </Button>
              </div>
            </div>

            <MotionReveal className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CUSTOM_SOLUTIONS.map((solution) => (
                <Link
                  key={solution.slug}
                  href={`/sob-medida/${solution.slug}`}
                  className="group flex flex-col justify-between border border-[#CBD5E1] bg-white rounded-sm overflow-hidden transition-colors hover:border-[#111827]"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC]">
                      <Image
                        src={solution.image}
                        alt={solution.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-xl font-bold text-[#111827] group-hover:text-[#15803D] transition-colors">
                        {solution.shortTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {solution.summary}
                      </p>
                    </div>
                  </div>
                  <span className="px-5 pb-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111827]">
                    Detalhes e orçamento
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 8.5 Equipamentos em destaque */}
      <section className="border-b border-[#E2E8F0] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
                Vitrine selecionada
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#111827]">
                Equipamentos em destaque
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#15803D]"
            >
              Ver todos os equipamentos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  ctaLocation="home_featured"
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-[#CBD5E1] bg-[#F8FAFC] p-8 rounded-sm">
              <div className="max-w-2xl">
                <p className="font-display text-xl font-bold text-[#111827]">
                  Consulte nosso catálogo oficial e disponibilidade atualizada
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Enquanto novos equipamentos são incluídos nesta vitrine, consulte nosso catálogo no WhatsApp ou fale diretamente com a equipe para confirmar os modelos e a disponibilidade.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild variant="whatsapp">
                    <TrackedExternalLink
                      href={COMPANY.contact.whatsappCatalogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      eventName="click_whatsapp"
                      eventParams={{
                        cta_location: "home_featured_empty_catalog",
                        quote_type: "official_catalog",
                      }}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Abrir catálogo oficial no WhatsApp
                    </TrackedExternalLink>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/catalogo">Explorar categorias do site</Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8.6 Segmentos atendidos */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
                Aplicações comerciais
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#111827]">
                Soluções para o seu tipo de estabelecimento
              </h2>
            </div>
            <Link
              href="/segmentos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#15803D]"
            >
              Ver todos os segmentos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <MotionReveal className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SEGMENTS.map((segment) => (
              <Link
                key={segment.slug}
                href={`/segmentos/${segment.slug}`}
                className="group flex flex-col justify-between border border-[#E2E8F0] bg-white p-6 rounded-sm transition-colors hover:border-[#111827]"
              >
                <div>
                  <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#E2E8F0] bg-[#F8FAFC] text-[#111827]">
                    <Store className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111827] group-hover:text-[#15803D] transition-colors">
                    {segment.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {segment.shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#111827]">
                  Ver equipamentos recomendados
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* 8.7 Referências de projetos; itens ilustrativos são identificados na galeria */}
      {publishedProjects.length > 0 ? (
        <section className="border-b border-[#E2E8F0] bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
                  Referências e projetos
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold text-[#111827]">
                  Portfólio de projetos sob medida
                </h2>
              </div>
              <Link
                href="/projetos"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#15803D]"
              >
                Ver todos os projetos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8">
              <ProjectGallery projects={publishedProjects} />
            </div>
          </div>
        </section>
      ) : null}

      {/* 8.8 Processo de orçamento */}
      <section className="border-b border-[#E2E8F0] bg-[#111827] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Atendimento sem burocracia
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white">
              Como solicitar seu orçamento em 3 etapas
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Escolha um equipamento ou envie sua ideia",
                desc: "Selecione um equipamento do catálogo, monte sua lista de interesse ou informe as medidas do seu projeto sob medida.",
              },
              {
                step: "02",
                title: "Receba atendimento personalizado e condições comerciais",
                desc: "Nossa equipe verifica disponibilidade, orienta sobre a configuração adequada e informa valores e opções de pagamento.",
              },
              {
                step: "03",
                title: "Combine retirada ou entrega",
                desc: "Alinhe a retirada diretamente na loja física em Guaianases ou a entrega a combinar para São Paulo e Grande SP.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="border border-[#1E293B] bg-[#1E293B]/60 p-6 rounded-sm"
              >
                <span className="font-display text-2xl font-extrabold text-emerald-400">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8.9 Perguntas frequentes */}
      <section className="border-b border-[#E2E8F0] bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
              Dúvidas frequentes
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#111827]">
              Perguntas sobre equipamentos, sob medida e atendimento
            </h2>
          </div>

          <div className="mt-8 border-t border-[#E2E8F0]">
            {HOME_FAQS.map((faq) => (
              <details key={faq.question} className="group border-b border-[#E2E8F0]">
                <summary className="flex list-none cursor-pointer items-center justify-between gap-3 py-4 text-left font-semibold text-[#111827] hover:text-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-[#64748B] transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8.10 Loja física e localização */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
                Loja física em Guaianases
              </p>
              <h2 className="font-display text-3xl font-bold text-[#111827]">
                Visite a {COMPANY.name}
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                Atendemos presencialmente em nossa loja na Zona Leste de São Paulo e via WhatsApp para toda a capital e Grande São Paulo.
              </p>

              <dl className="space-y-3 border-t border-[#E2E8F0] pt-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#111827]" />
                  <div>
                    <dt className="font-semibold text-[#111827]">Endereço</dt>
                    <dd className="text-[#475569]">{COMPANY.address.full}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                  <div>
                    <dt className="font-semibold text-[#111827]">WhatsApp</dt>
                    <dd>
                      <TrackedExternalLink
                        href={heroWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        eventName="click_whatsapp"
                        eventParams={{ cta_location: "home_store_section", quote_type: "general" }}
                        className="font-semibold text-[#15803D] hover:underline"
                      >
                        {COMPANY.contact.whatsappDisplay}
                      </TrackedExternalLink>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#111827]" />
                  <div>
                    <dt className="font-semibold text-[#111827]">Telefone fixo</dt>
                    <dd>
                      <TrackedExternalLink
                        href={COMPANY.contact.phoneHref}
                        eventName="click_phone"
                        eventParams={{ cta_location: "home_store_section" }}
                        className="text-[#475569] hover:text-[#111827]"
                      >
                        {COMPANY.contact.phoneDisplay}
                      </TrackedExternalLink>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="default">
                  <TrackedExternalLink
                    href={COMPANY.address.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_directions"
                    eventParams={{ cta_location: "home_store_section" }}
                  >
                    <MapPin className="h-4 w-4" />
                    Como chegar
                  </TrackedExternalLink>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/contato">Mais informações de contato</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LazyGoogleMap />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
