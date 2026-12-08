"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus } from "lucide-react";
import { saveCategoryAction } from "@/app/admin/actions";
import { slugify } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ImageUploader } from "./image-uploader";

export interface AdminCategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isVisible: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
}

export function CategoriesManager({
  initialCategories,
}: {
  initialCategories: AdminCategoryRow[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [sortOrder, setSortOrder] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");

  function resetForm() {
    setEditingId(null);
    setName("");
    setSlug("");
    setDescription("");
    setImageUrl("");
    setSortOrder(initialCategories.length + 1);
    setIsVisible(true);
    setSeoTitle("");
    setSeoDescription("");
    setFeedback(null);
  }

  function startEdit(c: AdminCategoryRow) {
    setEditingId(c.id);
    setName(c.name);
    setSlug(c.slug);
    setDescription(c.description ?? "");
    setImageUrl(c.imageUrl ?? "");
    setSortOrder(c.sortOrder);
    setIsVisible(c.isVisible);
    setSeoTitle(c.seoTitle ?? "");
    setSeoDescription(c.seoDescription ?? "");
    setShowForm(true);
    setFeedback(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    startTransition(async () => {
      const res = await saveCategoryAction(
        {
          name,
          slug: slug || slugify(name),
          description: description || null,
          imageUrl: imageUrl || null,
          sortOrder: Number(sortOrder) || 0,
          isVisible,
          seoTitle: seoTitle || null,
          seoDescription: seoDescription || null,
        },
        editingId ?? undefined
      );
      if (!res.ok) {
        setFeedback(res.error ?? "Erro ao salvar categoria.");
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
            Categorias
          </h1>
          <p className="text-sm text-[#64748B]">
            Organize a ordem, descrição, imagem e visibilidade das categorias do catálogo.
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
          {showForm ? "Fechar formulário" : "Nova categoria"}
        </Button>
      </div>

      {showForm ? (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border border-[#CBD5E1] bg-white p-6 rounded-sm"
        >
          <h2 className="font-display text-lg font-bold text-[#111827]">
            {editingId ? "Editar categoria" : "Criar categoria"}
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
              <label className="text-xs font-semibold text-[#334155]">Slug *</label>
              <Input
                required
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">Ordem</label>
              <Input
                type="number"
                min={0}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
              />
            </div>
            <div className="flex items-center pt-5">
              <label className="inline-flex items-center gap-2 text-sm text-[#111827] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isVisible}
                  onChange={(e) => setIsVisible(e.target.checked)}
                />
                Visível no catálogo público
              </label>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#334155]">Descrição</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#334155]">Imagem da categoria</label>
            <Input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
            />
            <ImageUploader onUploaded={(url) => setImageUrl(url)} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">SEO Title</label>
              <Input value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#334155]">SEO Description</label>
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
              {isPending ? "Salvando..." : "Salvar categoria"}
            </Button>
          </div>
        </form>
      ) : null}

      <div className="border border-[#E2E8F0] bg-white rounded-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs uppercase text-[#64748B]">
            <tr>
              <th className="px-4 py-3">Ordem</th>
              <th className="px-4 py-3">Categoria</th>
              <th className="px-4 py-3">Visibilidade</th>
              <th className="px-4 py-3 text-right">Editar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {initialCategories.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-semibold text-[#475569]">{c.sortOrder}</td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-[#111827]">{c.name}</p>
                  <p className="text-xs text-[#64748B]">/catalogo/{c.slug}</p>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={c.isVisible ? "success" : "secondary"}>
                    {c.isVisible ? "Visível" : "Oculta"}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => startEdit(c)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
