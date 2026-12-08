import React from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { buildGeneralQuoteWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-display text-sm font-bold uppercase tracking-widest text-[#64748B]">
        Erro 404
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#111827] sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#475569]">
        O endereço acessado pode ter sido removido ou alterado. Utilize os links abaixo para explorar o catálogo de equipamentos ou solicitar atendimento pelo WhatsApp.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild variant="default">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Voltar para o início
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/catalogo">Explorar catálogo</Link>
        </Button>
        <Button asChild variant="whatsapp">
          <a
            href={buildGeneralQuoteWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" />
            Falar no WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
