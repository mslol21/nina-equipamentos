"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Archive, Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import {
  archiveProductAction,
  saveProductAction,
  toggleProductPublishAction,
} from "@/app/admin/actions";
import { slugify } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ImageUploader } from "./image-uploader";

export interface AdminProductRow {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  subcategory: string | null;
  shortDescription: string;
  description: string;
  availability: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  isArchived: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  images: { url: string; alt: string; sortOrder: number }[];
  specifications: { label: string; value: string }[];
  segmentIds: string[];
}

export function ProductsManager({
  initialProducts,
  categories,
  segments,
}: {
  initialProducts: AdminProductRow[];
  categories: { id: string; name: string }[];
  segments: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [subcategory, setSubcategory] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [availability, setAvailability] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [images, setImages] = useState<{ url: string; alt: string }[]>([]);
  const [specs, setSpecs] = useState<{ label: string; value: string }[]>([]);
  const [segmentIds, setSegmentIds] = useState<string[]>([]);

  function resetForm() {
    setEditingId(null);
    setName("");
    setSlug("");
    setCategoryId(categories[0]?.id ?? "");
    setSubcategory("");
    setShortDescription("");
    setDescription("");
    setAvailability("");
    setIsFeatured(false);
    setIsPublished(false);
    setSeoTitle("");
    setSeoDescription("");
    setImages([]);
    setSpecs([]);
    setSegmentIds([]);
    setFeedback(null);
  }

  function startEdit(p: AdminProductRow) {
    setEditingId(p.id);
    setName(p.name);
    setSlug(p.slug);
    setCategoryId(p.categoryId);
    setSubcategory(p.subcategory ?? "");
    setShortDescription(p.shortDescription);
    setDescription(p.description);
    setAvailability(p.availability ?? "");
    setIsFeatured(p.isFeatured);
    setIsPublished(p.isPublished);
    setSeoTitle(p.seoTitle ?? "");
    setSeoDescription(p.seoDescription ?? "");
    setImages(p.images.map((i) => ({ url: i.url, alt: i.alt })));
    setSpecs(p.specifications);
    setSegmentIds(p.segmentIds);
    setShowForm(true);
    setFeedback(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    startTransition(async () => {
      const res = await saveProductAction(
        {
          name,
          slug: slug || slugify(name),
          categoryId,
          subcategory: subcategory || null,
          shortDescription,
          description,
          availability:
            availability === "available" ||
            availability === "on_order" ||
            availability === "consult"
              ? availability
              : null,
          isFeatured,
          isPublished,
          isArchived: false,
          seoTitle: seoTitle || null,
          seoDescription: seoDescription || null,
          segmentIds,
          specifications: specs.filter((s) => s.label.trim() && s.value.trim()),
          images: images
            .filter((i) => i.url.trim())
            .map((i, idx) => ({
              url: i.url.trim(),
              alt: i.alt.trim() || name,
              sortOrder: idx,
            })),
        },
        editingId ?? undefined
      );

      if (!res.ok) {
        setFeedback(res.error ?? "Erro ao salvar produto.");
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
            Produtos
          </h1>
          <p className="text-sm text-[#64748B]">
            Cadastre, edite, publique ou arquive equipamentos do catálogo.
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
          {showForm ? "Fechar formulário" : "Novo produto"}
        </Button>
      </div>

      {showForm ? (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 border border-[#CBD5E1] bg-white p-6 rounded-sm"
        >
          <h2 className="font-display text-lg font-bold text-[#111827]">
            {editingId ? "Editar produto" : "Cadastrar novo produto"}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">Nome *</label>
              <Input
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (!editingId) setSlug(slugify(e.target.value));
                }}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">Slug (URL) *</label>
              <Input
                required
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">Categoria *</label>
              <select
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="flex h-10 w-full rounded-sm border border-[#CBD5E1] bg-white px-3 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">Subcategoria</label>
              <Input
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                placeholder="Ex.: Expositores verticais, Chapas, Fornos..."
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">Disponibilidade</label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="flex h-10 w-full rounded-sm border border-[#CBD5E1] bg-white px-3 text-sm"
              >
                <option value="">Não informar</option>
                <option value="available">Disponível para consulta</option>
                <option value="on_order">Sob encomenda</option>
                <option value="consult">Consultar disponibilidade</option>
              </select>
            </div>

            <div className="flex items-center gap-6 pt-5">
              <label className="inline-flex items-center gap-2 text-sm text-[#111827] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                />
                Publicado
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-[#111827] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                />
                Destaque na Home
              </label>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">
              Descrição curta *
            </label>
            <Input
              required
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              maxLength={320}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">
              Descrição comercial completa *
            </label>
            <Textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          {/* Imagens */}
          <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                Imagens do produto
              </p>
              <div className="flex flex-wrap gap-2">
                <ImageUploader
                  onUploaded={(url) =>
                    setImages((prev) => [...prev, { url, alt: name || "Equipamento" }])
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setImages((prev) => [...prev, { url: "", alt: name }])}
                >
                  + Adicionar URL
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
                  placeholder="Texto alternativo (SEO)"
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

          {/* Especificações */}
          <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                Especificações técnicas confirmadas
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSpecs((prev) => [...prev, { label: "", value: "" }])}
              >
                + Especificação
              </Button>
            </div>

            {specs.map((spec, idx) => (
              <div key={idx} className="grid gap-2 sm:grid-cols-12 items-center">
                <Input
                  className="sm:col-span-5"
                  placeholder="Ex.: Voltagem, Dimensões..."
                  value={spec.label}
                  onChange={(e) =>
                    setSpecs((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, label: e.target.value } : item
                      )
                    )
                  }
                />
                <Input
                  className="sm:col-span-6"
                  placeholder="Valor confirmado"
                  value={spec.value}
                  onChange={(e) =>
                    setSpecs((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, value: e.target.value } : item
                      )
                    )
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setSpecs((prev) => prev.filter((_, i) => i !== idx))}
                >
                  <Trash2 className="h-4 w-4 text-red-700" />
                </Button>
              </div>
            ))}
          </div>

          {/* Segmentos */}
          {segments.length > 0 ? (
            <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                Segmentos recomendados
              </p>
              <div className="flex flex-wrap gap-3">
                {segments.map((seg) => {
                  const checked = segmentIds.includes(seg.id);
                  return (
                    <label
                      key={seg.id}
                      className="inline-flex items-center gap-1.5 text-xs text-[#334155] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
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
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* SEO */}
          <div className="grid gap-4 border-t border-[#E2E8F0] pt-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">
                SEO Title (opcional)
              </label>
              <Input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">
                SEO Description (opcional)
              </label>
              <Input
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
              />
            </div>
          </div>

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
              {isPending ? "Salvando..." : "Salvar produto"}
            </Button>
          </div>
        </form>
      ) : null}

      {/* Listagem */}
      <div className="border border-[#E2E8F0] bg-white rounded-sm overflow-x-auto">
        {initialProducts.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#64748B]">
            Nenhum produto cadastrado ainda. Clique em <strong>Novo produto</strong> para começar.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs uppercase text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Produto</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {initialProducts.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-[#111827]">{p.name}</p>
                    <p className="text-xs text-[#64748B]">/produto/{p.slug}</p>
                  </td>
                  <td className="px-4 py-3 text-[#475569]">{p.categoryName}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <Badge variant={p.isPublished ? "success" : "secondary"}>
                        {p.isPublished ? "Publicado" : "Oculto"}
                      </Badge>
                      {p.isFeatured ? <Badge variant="default">Destaque</Badge> : null}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        title="Editar"
                        onClick={() => startEdit(p)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        title={p.isPublished ? "Despublicar" : "Publicar"}
                        onClick={() =>
                          startTransition(async () => {
                            await toggleProductPublishAction(p.id, !p.isPublished);
                            router.refresh();
                          })
                        }
                      >
                        {p.isPublished ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4 text-[#15803D]" />
                        )}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        title="Arquivar"
                        onClick={() =>
                          startTransition(async () => {
                            await archiveProductAction(p.id);
                            router.refresh();
                          })
                        }
                      >
                        <Archive className="h-4 w-4 text-red-700" />
                      </Button>
                    </div>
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
