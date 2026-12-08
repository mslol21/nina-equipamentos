import React from "react";
import { COMPANY } from "@/lib/company";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/breadcrumbs";

export const metadata = buildPageMetadata({
  title: "Política de Privacidade | Nina Equipamentos",
  description:
    "Política de Privacidade e tratamento de dados do site oficial da Comércio Nina Equipamentos & Utilidades.",
  path: "/politica-de-privacidade",
});

export default function PoliticaPrivacidadePage() {
  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Início", href: "/" },
            { name: "Política de privacidade", href: "/politica-de-privacidade" },
          ]}
        />

        <h1 className="font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
          Política de Privacidade
        </h1>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#334155]">
          <section>
            <h2 className="font-display text-xl font-bold text-[#111827]">
              1. Identificação do controlador
            </h2>
            <p className="mt-2">
              Este site é operado pela <strong>{COMPANY.name}</strong>, com endereço em{" "}
              {COMPANY.address.full}, telefone {COMPANY.contact.phoneDisplay} e WhatsApp{" "}
              {COMPANY.contact.whatsappDisplay}.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#111827]">
              2. Dados coletados e finalidade
            </h2>
            <p className="mt-2">
              O catálogo público não exige cadastro, login ou envio de dados bancários. Quando você utiliza a funcionalidade opcional de Lista de Orçamento, os itens selecionados ficam armazenados apenas localmente no navegador do seu dispositivo (<code>localStorage</code>) para facilitar o envio da mensagem ao WhatsApp.
            </p>
            <p className="mt-2">
              Ao clicar nos botões de atendimento, você é direcionado voluntariamente ao WhatsApp oficial da empresa para solicitar informações comerciais e orçamentos.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#111827]">
              3. Cookies e mensuração
            </h2>
            <p className="mt-2">
              Ferramentas de mensuração de acesso e campanhas (como Google Tag Manager, Google Analytics 4, Google Ads e Meta Pixel), quando configuradas pela empresa, são ativadas apenas mediante consentimento do visitante. Não enviamos nome, telefone, mensagens ou outros dados pessoais identificáveis para plataformas de analytics.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#111827]">
              4. Direitos do titular (LGPD)
            </h2>
            <p className="mt-2">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar esclarecimentos sobre o tratamento de dados entrando em contato pelos canais oficiais da {COMPANY.name}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
