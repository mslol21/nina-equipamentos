"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Expand, MessageCircle } from "lucide-react";
import type { PublicProject } from "@/db/queries";
import { buildCustomProjectWhatsAppUrl } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TrackedExternalLink } from "@/components/common/tracked-link";
import { trackEvent } from "@/lib/analytics";

export function ProjectGallery({ projects }: { projects: PublicProject[] }) {
  const [selected, setSelected] = useState<PublicProject | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (projects.length === 0) {
    return null;
  }

  const openProject = (project: PublicProject) => {
    setSelected(project);
    setActiveImageIdx(0);
    trackEvent("view_custom_project", {
      product_id: project.id,
      product_name: project.title,
      category: project.equipmentType,
    });
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const cover = project.images[0];
          if (!cover) return null;
          const whatsappUrl = buildCustomProjectWhatsAppUrl(project.equipmentType);
          return (
            <article
              key={project.id}
              className="flex flex-col border border-[#E2E8F0] bg-white rounded-sm overflow-hidden"
            >
              <button
                type="button"
                onClick={() => openProject(project)}
                className="group relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] text-left cursor-pointer"
                aria-label={`Ampliar fotos do projeto ${project.title}`}
              >
                <Image
                  src={cover.url}
                  alt={cover.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-sm bg-[#111827]/85 px-2.5 py-1 text-xs font-semibold text-white">
                  <Expand className="h-3.5 w-3.5" />
                  Ampliar
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <Badge variant="secondary" className="w-fit">
                  {project.equipmentType}
                </Badge>
                {project.isIllustrative && <p className="mt-2 text-xs font-semibold text-[#475569]">Referência ilustrativa — não comprova projeto entregue.</p>}
                <h3 className="mt-2.5 font-display text-lg font-bold text-[#111827]">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">{project.description}</p>

                {project.features.length > 0 ? (
                  <ul className="mt-3 space-y-1 border-t border-[#F1F5F9] pt-3 text-xs text-[#334155]">
                    {project.features.slice(0, 4).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-auto pt-4">
                  <Button asChild variant="whatsapp" size="sm" className="w-full">
                    <TrackedExternalLink
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      eventName="click_whatsapp"
                      eventParams={{
                        product_name: project.title,
                        category: project.equipmentType,
                        cta_location: "project_card",
                        quote_type: "custom_project",
                      }}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Solicitar projeto semelhante
                    </TrackedExternalLink>
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl">
          {selected ? (
            <>
              <DialogHeader>
                <Badge variant="secondary" className="w-fit">
                  {selected.equipmentType}
                </Badge>
                <DialogTitle className="text-2xl">{selected.title}</DialogTitle>
                <DialogDescription>{selected.isIllustrative ? "Referência ilustrativa. " : ""}{selected.description}</DialogDescription>
              </DialogHeader>

              {selected.images[activeImageIdx] ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] rounded-sm">
                  <Image
                    src={selected.images[activeImageIdx]!.url}
                    alt={selected.images[activeImageIdx]!.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-contain"
                  />
                </div>
              ) : null}

              {selected.images.length > 1 ? (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {selected.images.map((img, idx) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-sm border-2 cursor-pointer ${
                        idx === activeImageIdx ? "border-[#111827]" : "border-[#E2E8F0]"
                      }`}
                    >
                      <Image src={img.url} alt={img.alt} fill sizes="80px" className="object-cover" />
                    </button>
                  ))}
                </div>
              ) : null}

              <div className="flex justify-end">
                <Button asChild variant="whatsapp">
                  <TrackedExternalLink
                    href={buildCustomProjectWhatsAppUrl(selected.equipmentType)}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_whatsapp"
                    eventParams={{
                      product_name: selected.title,
                      category: selected.equipmentType,
                      cta_location: "project_lightbox",
                      quote_type: "custom_project",
                    }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Solicitar projeto semelhante no WhatsApp
                  </TrackedExternalLink>
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
