import { COMPANY } from "./company";

export interface QuoteMessageItem {
  name: string;
  quantity: number;
  category?: string;
}

function sanitizeText(value: string, maxLength = 160): string {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, maxLength);
}

export function buildWhatsAppUrl(message: string, phoneE164: string = COMPANY.contact.whatsappE164): string {
  const cleanPhone = phoneE164.replace(/\D/g, "") || COMPANY.contact.whatsappE164;
  const trimmed = message.trim();
  if (!trimmed) {
    return `https://wa.me/${cleanPhone}`;
  }
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(trimmed)}`;
}

export function buildProductWhatsAppUrl(productName: string, phoneE164?: string): string {
  const safeName = sanitizeText(productName, 140);
  const message = `Olá! Vi o produto ${safeName} no site da Comércio Nina Equipamentos e gostaria de consultar valores e disponibilidade.`;
  return buildWhatsAppUrl(message, phoneE164);
}

export function buildCustomProjectWhatsAppUrl(projectType: string, phoneE164?: string): string {
  const safeType = sanitizeText(projectType, 140);
  const message = `Olá! Gostaria de solicitar um orçamento para ${safeType} sob medida. Podemos conversar sobre as dimensões e características necessárias?`;
  return buildWhatsAppUrl(message, phoneE164);
}

export function buildCategoryWhatsAppUrl(categoryName: string, phoneE164?: string): string {
  const safeCat = sanitizeText(categoryName, 100);
  const message = `Olá! Gostaria de consultar equipamentos disponíveis na categoria ${safeCat} da Comércio Nina Equipamentos.`;
  return buildWhatsAppUrl(message, phoneE164);
}

export function buildGeneralQuoteWhatsAppUrl(context?: string, phoneE164?: string): string {
  if (context) {
    const safeContext = sanitizeText(context, 140);
    return buildWhatsAppUrl(
      `Olá! Vim pelo site da Comércio Nina Equipamentos e gostaria de solicitar um orçamento sobre ${safeContext}.`,
      phoneE164
    );
  }
  return buildWhatsAppUrl(
    "Olá! Vim pelo site da Comércio Nina Equipamentos e gostaria de solicitar um orçamento.",
    phoneE164
  );
}

export function buildQuoteListWhatsAppUrl(
  items: QuoteMessageItem[],
  notes?: string,
  phoneE164?: string
): string {
  const validItems = items.filter((item) => item.name.trim().length > 0 && item.quantity > 0);
  if (validItems.length === 0) {
    return buildGeneralQuoteWhatsAppUrl(undefined, phoneE164);
  }

  const lines = [
    "Olá! Montei uma lista de interesse no site da Comércio Nina Equipamentos e gostaria de consultar valores e disponibilidade:",
    "",
    ...validItems.map((item, idx) => {
      const safeName = sanitizeText(item.name, 120);
      const qty = Math.max(1, Math.min(999, Math.floor(item.quantity)));
      const cat = item.category ? ` (${sanitizeText(item.category, 60)})` : "";
      return `${idx + 1}. ${qty}x ${safeName}${cat}`;
    }),
  ];

  const safeNotes = notes ? sanitizeText(notes, 400) : "";
  if (safeNotes) {
    lines.push("", `Observações: ${safeNotes}`);
  }

  return buildWhatsAppUrl(lines.join("\n"), phoneE164);
}
