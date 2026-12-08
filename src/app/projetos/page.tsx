import React from "react";
import Link from "next/link";
import { MessageCircle, Ruler } from "lucide-react";
import { getPublishedProjects } from "@/db/queries";
import { buildCustomProjectWhatsAppUrl } from "@/lib/whatsapp";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/common/breadcrumbs";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { Button } from "@/components/ui/button";
import { TrackedExternalLink } from "@/components/common/tracked-link";

export const metadata = buildPageMetadata({
  title: "Portfólio de Projetos Sob Medida | Nina Equipamentos",
  description:
    "Conheça trabalhos de fabricação sob medida em aço inox, vitrines refrigeradas, estufas e coifas industriais desenvolvidos pela Comércio Nina Equipamentos em São Paulo.",
  path: "/projetos",
});

export default async function ProjetosPage() {
  const projects = await getPublishedProjects(24);
  const whatsappUrl = buildCustomProjectWhatsAppUrl("projeto sob medida");

  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Início", href: "/" },
            { name: "Projetos", href: "/projetos" },
          ]}
        />

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
            Trabalhos realizados
          </p>
          <h1 className="font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Portfólio de projetos sob medida
          </h1>
          <p className="text-base leading-relaxed text-[#475569]">
            Acompanhe exemplos reais de vitrines refrigeradas, vitrines secas, estufas, coifas industriais, mesas, bancadas e pias em aço inox fabricados sob encomenda.
          </p>
        </div>

        <div className="mt-10">
          {projects.length > 0 ? (
            <ProjectGallery projects={projects} />
          ) : (
            <div className="border border-[#CBD5E1] bg-[#F8FAFC] p-8 rounded-sm max-w-2xl">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#111827] text-white">
                <Ruler className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#111827]">
                Galeria de fotografias reais em atualização
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Publicamos nesta seção exclusivamente fotografias reais de projetos executados pela Comércio Nina Equipamentos. Enquanto novos registros são cadastrados pelo painel administrativo, nossa equipe pode enviar referências e orientar seu projeto diretamente pelo WhatsApp.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="whatsapp">
                  <TrackedExternalLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_whatsapp"
                    eventParams={{
                      cta_location: "projects_empty_state",
                      quote_type: "custom_project",
                    }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Solicitar orçamento sob medida
                  </TrackedExternalLink>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/sob-medida">Ver linhas sob medida</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
