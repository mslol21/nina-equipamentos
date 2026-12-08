"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildGeneralQuoteWhatsAppUrl } from "@/lib/whatsapp";
import { TrackedExternalLink } from "@/components/common/tracked-link";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const href = buildGeneralQuoteWhatsAppUrl();

  return (
    <div className="fixed bottom-4 right-4 z-30 sm:bottom-6 sm:right-6">
      <TrackedExternalLink
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Solicitar orçamento pelo WhatsApp"
        eventName="click_whatsapp"
        eventParams={{ cta_location: "floating_button", quote_type: "general" }}
        className="inline-flex items-center gap-2 rounded-sm bg-[#15803D] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-black/10 transition-colors hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111827] focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">Orçamento WhatsApp</span>
      </TrackedExternalLink>
    </div>
  );
}
