import { describe, expect, it } from "vitest";
import {
  buildCustomProjectWhatsAppUrl,
  buildProductWhatsAppUrl,
  buildQuoteListWhatsAppUrl,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

describe("WhatsApp URL builders", () => {
  it("gera mensagem exata de produto com encodeURIComponent", () => {
    const url = buildProductWhatsAppUrl("Freezer Horizontal 400L");
    expect(url).toContain("https://wa.me/5511934499175?text=");
    const decoded = decodeURIComponent(url.split("text=")[1]!);
    expect(decoded).toBe(
      "Olá! Vi o produto Freezer Horizontal 400L no site da Comércio Nina Equipamentos e gostaria de consultar valores e disponibilidade."
    );
  });

  it("gera mensagem exata para projeto sob medida", () => {
    const url = buildCustomProjectWhatsAppUrl("Vitrine Refrigerada");
    const decoded = decodeURIComponent(url.split("text=")[1]!);
    expect(decoded).toBe(
      "Olá! Gostaria de solicitar um orçamento para Vitrine Refrigerada sob medida. Podemos conversar sobre as dimensões e características necessárias?"
    );
  });

  it("consolida lista de orçamento com quantidades e observações", () => {
    const url = buildQuoteListWhatsAppUrl(
      [
        { name: "Chapa Profissional", quantity: 2, category: "Cocção e Padaria" },
        { name: "Coifa Inox", quantity: 1 },
      ],
      "Entrega em Guaianases"
    );
    const decoded = decodeURIComponent(url.split("text=")[1]!);
    expect(decoded).toContain("1. 2x Chapa Profissional (Cocção e Padaria)");
    expect(decoded).toContain("2. 1x Coifa Inox");
    expect(decoded).toContain("Observações: Entrega em Guaianases");
  });

  it("sanitiza quebras de linha e caracteres inválidos no telefone", () => {
    const url = buildWhatsAppUrl("Teste", "(11) 93449-9175");
    expect(url.startsWith("https://wa.me/11934499175?text=")).toBe(true);
  });
});
