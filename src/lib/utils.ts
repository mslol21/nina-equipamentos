import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

/** Official public origin, never a preview deployment or localhost by default. */
export function getSiteUrl(): string {
  const fallback = "https://nina-equipamentos.vercel.app";
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return fallback;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.origin
      : fallback;
  } catch {
    return fallback;
  }
}

/** This landing is a public prototype until the client confirms the official domain. */
export function isSiteIndexable(): boolean {
  return process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true"
    && process.env.VERCEL_ENV !== "preview";
}

export function formatAvailabilityLabel(status: string | null | undefined): string | null {
  switch (status) {
    case "available":
      return "Disponível para consulta";
    case "on_order":
      return "Sob encomenda";
    case "consult":
      return "Consultar disponibilidade";
    default:
      return null;
  }
}
