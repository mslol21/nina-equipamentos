"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ClipboardPlus, MessageCircle } from "lucide-react";
import type { PublicProduct } from "@/db/queries";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { formatAvailabilityLabel } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrackedExternalLink } from "@/components/common/tracked-link";
import { VisualPlaceholder } from "@/components/common/visual-placeholder";
import { useQuote } from "@/components/quote/quote-context";
import { trackEvent } from "@/lib/analytics";

export function ProductCard({
  product,
  ctaLocation = "catalog_card",
}: {
  product: PublicProduct;
  ctaLocation?: string;
}) {
  const { addItem, setIsOpen } = useQuote();
  const primaryImage = product.images[0];
  const availabilityLabel = formatAvailabilityLabel(product.availability);
  const whatsappUrl = buildProductWhatsAppUrl(product.name);

  const handleAddToQuote = () => {
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: product.category.name,
      imageUrl: primaryImage?.url ?? null,
    });
    setIsOpen(true);
  };

  return (
    <article className="group flex min-w-0 flex-col border border-[#E2E8F0] bg-white rounded-sm transition-colors hover:border-[#94A3B8]">
      <Link
        href={`/produto/${product.slug}`}
        onClick={() =>
          trackEvent("select_item", {
            product_id: product.id,
            product_name: product.name,
            category: product.category.name,
            cta_location: ctaLocation,
          })
        }
        className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC]"
      >
        {primaryImage ? (
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <VisualPlaceholder
            label={product.name}
            sublabel="Foto oficial em atualização"
            compact
            className="h-full w-full border-0"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary">{product.category.name}</Badge>
          {product.isIllustrative ? (
            <Badge variant="outline">Modelo ilustrativo</Badge>
          ) : availabilityLabel ? (
            <Badge variant="success">{availabilityLabel}</Badge>
          ) : null}
        </div>

        <h3 className="font-display text-lg font-bold leading-snug text-[#111827]">
          <Link href={`/produto/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm text-[#475569]">
          {product.shortDescription}
        </p>

        {product.specifications.length > 0 ? (
          <dl className="mt-3 space-y-1 border-t border-[#F1F5F9] pt-2.5 text-xs text-[#475569]">
            {product.specifications.slice(0, 2).map((spec) => (
              <div key={spec.id} className="flex justify-between gap-2">
                <dt className="font-medium text-[#64748B]">{spec.label}:</dt>
                <dd className="min-w-0 text-right font-semibold text-[#111827] truncate">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-auto pt-4 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href={`/produto/${product.slug}`}>Ver detalhes</Link>
            </Button>
            <Button asChild variant="whatsapp" size="sm">
              <TrackedExternalLink
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="click_whatsapp"
                eventParams={{
                  product_id: product.id,
                  product_name: product.name,
                  category: product.category.name,
                  cta_location: ctaLocation,
                  quote_type: "product",
                }}
                recordConversionProductId={product.id}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Consultar valor
              </TrackedExternalLink>
            </Button>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleAddToQuote}
            className="w-full text-xs text-[#475569]"
          >
            <ClipboardPlus className="h-3.5 w-3.5" />
            Adicionar à lista de orçamento
          </Button>
        </div>
      </div>
    </article>
  );
}
