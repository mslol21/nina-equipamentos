"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { saveCustomProjectAction } from "@/app/admin/actions";
import { slugify } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ImageUploader } from "./image-uploader";

export interface AdminProjectRow {
  id: string;
  title: string;
  slug: string;
  equipmentType: string;
  description: string;
  features: string[];
  isPublished: boolean;
  images: { url: string; alt: string; sortOrder: number }[];
  segmentIds: string[];
}

export function ProjectsManager({
  initialProjects,
  segments,
}: {
  initialProjects: AdminProjectRow[];
  segments: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [description, setDescription] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [images, setImages] = useState<{ url: string; alt: string }[]>([]);
  const [segmentIds, setSegmentIds] = useState<string[]>([]);

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setEquipmentType("");
    setDescription("");
    setFeaturesText("");
    setIsPublished(false);
    setImages([]);
    setSegmentIds([]);
    setFeedback(null);
  }

  function startEdit(p: AdminProjectRow) {
    setEditingId(p.id);
    setTitle(p.title);
    setSlug(p.slug);
    setEquipmentType(p.equipmentType);
    setDescription(p.description);
    setFeaturesText(p.features.join("\n"));
    setIsPublished(p.isPublished);
    setImages(p.images.map((i) => ({ url: i.url, alt: i.alt })));
    setSegmentIds(p.segmentIds);
    setShowForm(true);
    setFeedback(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    startTransition(async () => {
      const features = featuresText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

      const res = await saveCustomProjectAction(
        {
          title,
          slug: slug || slugify(title),
          equipmentType,
          description,
          features,
          isPublished,
          segmentIds,
          images: images
            .filter((i) => i.url.trim())
            .map((i, idx) => ({
              url: i.url.trim(),
              alt: i.alt.trim() || title,
              sortOrder: idx,
            })),
        },
        editingId ?? undefined
      );
      if (!res.ok) {
        setFeedback(res.error ?? "Erro ao salvar projeto.");
        return;
      }
      setShowForm(false);
      resetForm();
      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#111827]">
            Projetos sob medida
          </h1>
          <p className="text-sm text-[#64748B]">
            Publique somente trabalhos reais com fotografias fornecidas pela empresa.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            resetForm();
            setShowForm((prev) => !prev);
          }}
        >
          <Plus className="h-4 w-4" />
          {showForm ? "Fechar formulário" : "Novo projeto"}
        </Button>
      </div>

      {showForm ? (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border border-[#CBD5E1] bg-white p-6 rounded-sm"
        >
          <h2 className="font-display text-lg font-bold text-[#111827]">
            {editingId ? "Editar projeto" : "Cadastrar projeto sob medida"}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">Nome do projeto *</label>
              <Input
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!editingId) setSlug(slugify(e.target.value));
                }}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">Slug *</label>
              <Input
                required
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">
                Tipo de equipamento *
              </label>
              <Input
                required
                placeholder="Ex.: Vitrine refrigerada, Coifa industrial, Bancada em inox"
                value={equipmentType}
                onChange={(e) => setEquipmentType(e.target.value)}
              />
            </div>
            <div className="flex items-center pt-5">
              <label className="inline-flex items-center gap-2 text-sm text-[#111827] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                />
                Publicar na vitrine (exige ao menos 1 foto real)
              </label>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">Descrição *</label>
            <Textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">
              Características fornecidas (uma por linha)
            </label>
            <Textarea
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              placeholder={"Estrutura em aço inox\nMedidas sob encomenda"}
            />
          </div>

          <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                Galeria de fotos reais
              </p>
              <div className="flex gap-2">
                <ImageUploader
                  onUploaded={(url) =>
                    setImages((prev) => [...prev, { url, alt: title || "Projeto sob medida" }])
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setImages((prev) => [...prev, { url: "", alt: title }])}
                >
                  + URL
                </Button>
              </div>
            </div>
            {images.map((img, idx) => (
              <div key={idx} className="grid gap-2 sm:grid-cols-12 items-center">
                <Input
                  className="sm:col-span-6"
                  placeholder="https://..."
                  value={img.url}
                  onChange={(e) =>
                    setImages((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, url: e.target.value } : item
                      )
                    )
                  }
                />
                <Input
                  className="sm:col-span-5"
                  placeholder="Descrição da imagem (alt)"
                  value={img.alt}
                  onChange={(e) =>
                    setImages((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, alt: e.target.value } : item
                      )
                    )
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                >
                  <Trash2 className="h-4 w-4 text-red-700" />
                </Button>
              </div>
            ))}
          </div>

          {segments.length > 0 ? (
            <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                Segmentos relacionados
              </p>
              <div className="flex flex-wrap gap-3">
                {segments.map((seg) => (
                  <label
                    key={seg.id}
                    className="inline-flex items-center gap-1.5 text-xs text-[#334155] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={segmentIds.includes(seg.id)}
                      onChange={(e) =>
                        setSegmentIds((prev) =>
                          e.target.checked
                            ? [...prev, seg.id]
                            : prev.filter((id) => id !== seg.id)
                        )
                      }
                    />
                    {seg.name}
                  </label>
                ))}
              </div>
            </div>
          ) : null}

          {feedback ? (
            <p className="rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
              {feedback}
            </p>
          ) : null}

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Salvando..." : "Salvar projeto"}
            </Button>
          </div>
        </form>
      ) : null}

      <div className="border border-[#E2E8F0] bg-white rounded-sm overflow-x-auto">
        {initialProjects.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#64748B]">
            Nenhum projeto sob medida cadastrado. A seção de portfólio na Home permanece oculta até a publicação de projetos com fotos reais.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs uppercase text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Projeto</th>
                <th className="px-4 py-3">Equipamento</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Editar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {initialProjects.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-semibold text-[#111827]">{p.title}</td>
                  <td className="px-4 py-3 text-[#475569]">{p.equipmentType}</td>
                  <td className="px-4 py-3">
                    <Badge variant={p.isPublished ? "success" : "secondary"}>
                      {p.isPublished ? "Publicado" : "Oculto"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => startEdit(p)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
