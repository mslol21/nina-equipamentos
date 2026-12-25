import React from "react";
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { buildGeneralQuoteWhatsAppUrl } from "@/lib/whatsapp";
import { buildLocalBusinessJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { JsonLd } from "@/components/common/json-ld";
import { Button } from "@/components/ui/button";
import { TrackedExternalLink } from "@/components/common/tracked-link";
import { LazyGoogleMap } from "@/components/common/lazy-google-map";

export const metadata = buildPageMetadata({
  title: "Loja Física em Guaianases e Contato | Nina Equipamentos",
  description:
    "Visite a Comércio Nina Equipamentos na Estrada do Lageado Velho, 310 — Guaianases, São Paulo. Atendimento pelo WhatsApp (11) 93449-9175 e telefone (11) 4213-0595.",
  path: "/contato",
});

export default function ContatoPage() {
  const whatsappUrl = buildGeneralQuoteWhatsAppUrl();

  return (
    <div className="bg-white py-12">
      <JsonLd data={buildLocalBusinessJsonLd()} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Início", href: "/" },
            { name: "Loja e contato", href: "/contato" },
          ]}
        />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
            Atendimento comercial
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Loja física em Guaianases e canais de atendimento
          </h1>
          <p className="text-base leading-relaxed text-[#475569]">
            Fale diretamente com nossa equipe para solicitar orçamentos de equipamentos comerciais, consultar disponibilidade ou enviar medidas para fabricação sob encomenda em {COMPANY.serviceArea}.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="border border-[#E2E8F0] bg-[#F8FAFC] p-6 rounded-sm space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Empresa
                </p>
                <p className="mt-1 font-display text-xl font-bold text-[#111827]">
                  {COMPANY.name}
                </p>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#111827]" />
                <div>
                  <p className="text-sm font-semibold text-[#111827]">Endereço da loja física</p>
                  <p className="text-sm text-[#475569]">{COMPANY.address.full}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
                <div>
                  <p className="text-sm font-semibold text-[#111827]">WhatsApp de atendimento</p>
                  <TrackedExternalLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_whatsapp"
                    eventParams={{ cta_location: "contact_page", quote_type: "general" }}
                    className="text-sm font-semibold text-[#15803D] hover:underline"
                  >
                    {COMPANY.contact.whatsappDisplay}
                  </TrackedExternalLink>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#111827]" />
                <div>
                  <p className="text-sm font-semibold text-[#111827]">Telefone fixo</p>
                  <TrackedExternalLink
                    href={COMPANY.contact.phoneHref}
                    eventName="click_phone"
                    eventParams={{ cta_location: "contact_page" }}
                    className="text-sm text-[#475569] hover:text-[#111827]"
                  >
                    {COMPANY.contact.phoneDisplay}
                  </TrackedExternalLink>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <Button asChild variant="whatsapp" size="lg" className="w-full">
                  <TrackedExternalLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_whatsapp"
                    eventParams={{ cta_location: "contact_page_cta", quote_type: "general" }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Solicitar orçamento no WhatsApp
                  </TrackedExternalLink>
                </Button>

                <Button asChild variant="outline" size="default" className="w-full">
                  <TrackedExternalLink
                    href={COMPANY.contact.whatsappCatalogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_whatsapp"
                    eventParams={{
                      cta_location: "contact_page_catalog",
                      quote_type: "official_catalog",
                    }}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Abrir catálogo oficial no WhatsApp
                  </TrackedExternalLink>
                </Button>

                <Button asChild variant="default" size="default" className="w-full">
                  <TrackedExternalLink
                    href={COMPANY.address.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_directions"
                    eventParams={{ cta_location: "contact_page_directions" }}
                  >
                    <MapPin className="h-4 w-4" />
                    Como chegar (Google Maps)
                  </TrackedExternalLink>
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <LazyGoogleMap />
            <div className="border border-[#E2E8F0] bg-white p-5 rounded-sm text-sm text-[#475569]">
              <p className="font-semibold text-[#111827]">
                Região de atendimento e logística
              </p>
              <p className="mt-1">
                Atendemos clientes em {COMPANY.serviceArea}. Trabalhamos com retirada presencial na loja em Guaianases ou entrega a combinar conforme o equipamento e o endereço informado no orçamento.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
