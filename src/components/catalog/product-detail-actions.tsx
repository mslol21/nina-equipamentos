"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Check, ClipboardPlus, MessageCircle, Share2 } from "lucide-react";
import type { PublicProduct } from "@/db/queries";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { TrackedExternalLink } from "@/components/common/tracked-link";
import { VisualPlaceholder } from "@/components/common/visual-placeholder";
import { useQuote } from "@/components/quote/quote-context";
import { trackEvent } from "@/lib/analytics";

export function ProductDetailGallery({ product }: { product: PublicProduct }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeImage = product.images[selectedIdx];

  useEffect(() => {
    trackEvent("view_item", {
      product_id: product.id,
      product_name: product.name,
      category: product.category.name,
    });
  }, [product.id, product.name, product.category.name]);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] rounded-sm">
        {activeImage ? (
          <Image
            src={activeImage.url}
            alt={activeImage.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain"
          />
        ) : (
          <VisualPlaceholder
            label={product.name}
            sublabel="Fotografia oficial em atualização"
            className="h-full w-full border-0"
          />
        )}
      </div>

      {product.images.length > 1 ? (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {product.images.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-label={`Visualizar imagem ${idx + 1} de ${product.name}`}
              className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-sm border-2 cursor-pointer ${
                idx === selectedIdx ? "border-[#111827]" : "border-[#E2E8F0]"
              }`}
            >
              <Image src={img.url} alt={img.alt} fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function ProductDetailActions({ product }: { product: PublicProduct }) {
  const { addItem, setIsOpen } = useQuote();
  const [copied, setCopied] = useState(false);

  const whatsappUrl = buildProductWhatsAppUrl(product.name);

  const handleAddToQuote = () => {
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: product.category.name,
      imageUrl: product.images[0]?.url ?? null,
    });
    setIsOpen(true);
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: product.shortDescription,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // User cancelled share dialog
    }
  };

  return (
    <div className="space-y-3 pt-2">
      <Button asChild variant="whatsapp" size="lg" className="w-full">
        <TrackedExternalLink
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          eventName="click_whatsapp"
          eventParams={{
            product_id: product.id,
            product_name: product.name,
            category: product.category.name,
            cta_location: "product_detail_primary",
            quote_type: "product",
          }}
          recordConversionProductId={product.id}
        >
          <MessageCircle className="h-5 w-5" />
          Consultar valor e disponibilidade no WhatsApp
        </TrackedExternalLink>
      </Button>

      <div className="grid grid-cols-2 gap-2.5">
        <Button type="button" variant="outline" size="default" onClick={handleAddToQuote}>
          <ClipboardPlus className="h-4 w-4" />
          Adicionar à lista
        </Button>
        <Button type="button" variant="outline" size="default" onClick={handleShare}>
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[#15803D]" />
              Link copiado
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4" />
              Compartilhar
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
