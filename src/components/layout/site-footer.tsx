import React from "react";
import Link from "next/link";
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY, CUSTOM_SOLUTIONS, INITIAL_CATEGORIES } from "@/lib/company";
import { buildGeneralQuoteWhatsAppUrl } from "@/lib/whatsapp";
import { TrackedExternalLink } from "@/components/common/tracked-link";

export function SiteFooter() {
  const quoteUrl = buildGeneralQuoteWhatsAppUrl();

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#111827] text-[#CBD5E1]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Coluna 1: Empresa */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-white text-[#111827] font-display font-extrabold text-base">
                CN
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {COMPANY.name}
                </p>
                <p className="text-xs text-[#94A3B8]">
                  {COMPANY.serviceArea}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#94A3B8]">
              Fabricação sob medida de vitrines, coifas, mesas, bancadas e pias em aço inox, além de equipamentos comerciais para estabelecimentos de alimentação e varejo.
            </p>
          </div>

          {/* Coluna 2: Catálogo e Sob Medida */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Soluções
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/sob-medida" className="hover:text-white transition-colors">
                  Fabricação sob medida
                </Link>
              </li>
              {CUSTOM_SOLUTIONS.map((sol) => (
                <li key={sol.slug}>
                  <Link
                    href={`/sob-medida/${sol.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {sol.shortTitle}
                  </Link>
                </li>
              ))}
              {INITIAL_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/catalogo/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Institucional */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="hover:text-white transition-colors">
                  Catálogo de equipamentos
                </Link>
              </li>
              <li>
                <Link href="/segmentos" className="hover:text-white transition-colors">
                  Segmentos atendidos
                </Link>
              </li>
              <li>
                <Link href="/projetos" className="hover:text-white transition-colors">
                  Portfólio de projetos
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-white transition-colors">
                  Loja física e contato
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="hover:text-white transition-colors"
                >
                  Política de privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Loja física e atendimento */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Loja física e atendimento
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" />
                <span>{COMPANY.address.full}</span>
              </li>
              <li>
                <TrackedExternalLink
                  href={quoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_whatsapp"
                  eventParams={{ cta_location: "footer_whatsapp", quote_type: "general" }}
                  className="inline-flex items-center gap-2 font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp: {COMPANY.contact.whatsappDisplay}
                </TrackedExternalLink>
              </li>
              <li>
                <TrackedExternalLink
                  href={COMPANY.contact.phoneHref}
                  eventName="click_phone"
                  eventParams={{ cta_location: "footer_phone" }}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                  Telefone: {COMPANY.contact.phoneDisplay}
                </TrackedExternalLink>
              </li>
              <li>
                <TrackedExternalLink
                  href={COMPANY.contact.whatsappCatalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_whatsapp"
                  eventParams={{ cta_location: "footer_catalog", quote_type: "official_catalog" }}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                  Catálogo oficial no WhatsApp
                </TrackedExternalLink>
              </li>
              <li className="pt-1">
                <TrackedExternalLink
                  href={COMPANY.address.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="click_directions"
                  eventParams={{ cta_location: "footer_directions" }}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#334155] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E293B] transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Como chegar
                </TrackedExternalLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#1E293B] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name}. Todos os direitos reservados.
          </p>
          <p>
            Solução comercial desenvolvida no ecossistema{" "}
            <span className="font-semibold text-white">{COMPANY.ecosystem}</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
