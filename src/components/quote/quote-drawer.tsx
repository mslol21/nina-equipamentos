"use client";

import React from "react";
import Link from "next/link";
import { ClipboardList, MessageCircle, Minus, Plus, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useQuote } from "./quote-context";
import { buildQuoteListWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function QuoteDrawer() {
  const { items, notes, totalCount, isOpen, setIsOpen, updateQuantity, removeItem, setNotes, clearQuote } =
    useQuote();

  const whatsappUrl = buildQuoteListWhatsAppUrl(
    items.map((it) => ({ name: it.name, quantity: it.quantity, category: it.category })),
    notes
  );

  const handleSendWhatsApp = () => {
    trackEvent("submit_quote_intent", {
      cta_location: "quote_drawer",
      quote_type: "quote_list",
      item_count: totalCount,
    });
    trackEvent("click_whatsapp", {
      cta_location: "quote_drawer",
      quote_type: "quote_list",
      item_count: totalCount,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-lg" aria-label="Lista de orçamento">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <ClipboardList className="h-5 w-5 text-[#15803D]" />
            Lista de orçamento ({totalCount})
          </DialogTitle>
          <DialogDescription>
            Selecione os equipamentos desejados e envie tudo em uma única mensagem pelo WhatsApp para consultar valores e disponibilidade.
          </DialogDescription>
        </DialogHeader>

        {items.length === 0 ? (
          <div className="border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-6 text-center rounded-sm">
            <p className="text-sm font-medium text-[#111827]">
              Sua lista de orçamento está vazia.
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Navegue pelo catálogo e adicione equipamentos para enviar um pedido consolidado.
            </p>
            <div className="mt-4 flex justify-center gap-2">
              <Button asChild variant="outline" size="sm" onClick={() => setIsOpen(false)}>
                <Link href="/catalogo">Explorar catálogo</Link>
              </Button>
              <Button asChild variant="default" size="sm" onClick={() => setIsOpen(false)}>
                <Link href="/sob-medida">Projetos sob medida</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <ul className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-sm max-h-64 overflow-y-auto">
              {items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 p-3">
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/produto/${item.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="block truncate text-sm font-semibold text-[#111827] hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#64748B]">{item.category}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      aria-label={`Diminuir quantidade de ${item.name}`}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </Button>
                    <span className="w-7 text-center text-sm font-semibold text-[#111827]">
                      {item.quantity}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      aria-label={`Aumentar quantidade de ${item.name}`}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-[#64748B] hover:text-red-700"
                      aria-label={`Remover ${item.name}`}
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-1.5">
              <label
                htmlFor="quote-notes"
                className="text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Observações (opcional)
              </label>
              <Textarea
                id="quote-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: medidas do espaço, bairro para entrega ou urgência do projeto..."
                maxLength={400}
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearQuote}
                className="text-[#64748B]"
              >
                Limpar lista
              </Button>
              <Button asChild variant="whatsapp" size="lg" onClick={handleSendWhatsApp}>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Enviar lista pelo WhatsApp
                </a>
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
