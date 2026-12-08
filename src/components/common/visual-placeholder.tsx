import React from "react";
import { Wrench, Snowflake, Flame, Store, UtensilsCrossed, Ruler } from "lucide-react";
import { cn } from "@/lib/utils";

type PlaceholderIcon = "inox" | "refrigeracao" | "coccao" | "mercado" | "utilidades" | "medida";

interface VisualPlaceholderProps {
  label: string;
  sublabel?: string;
  icon?: PlaceholderIcon;
  className?: string;
  compact?: boolean;
}

const ICON_MAP: Record<PlaceholderIcon, React.ComponentType<{ className?: string }>> = {
  inox: Wrench,
  refrigeracao: Snowflake,
  coccao: Flame,
  mercado: Store,
  utilidades: UtensilsCrossed,
  medida: Ruler,
};

/**
 * Placeholder visual técnico e transparente para ambientes em que fotografias
 * oficiais ainda não foram fornecidas pela Comércio Nina Equipamentos.
 * Nunca simula fotografia real de equipamento ou projeto executado.
 */
export function VisualPlaceholder({
  label,
  sublabel = "Imagem oficial em atualização",
  icon = "inox",
  className,
  compact = false,
}: VisualPlaceholderProps) {
  const Icon = ICON_MAP[icon];

  return (
    <div
      role="img"
      aria-label={`${label} — ${sublabel}`}
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] text-center industrial-grid-bg",
        compact ? "p-4" : "p-6",
        className
      )}
    >
      <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-sm border border-[#CBD5E1] bg-white text-[#111827] shadow-2xs">
        <Icon className="h-5 w-5" />
      </div>
      <p className="font-display text-sm font-bold tracking-tight text-[#111827] max-w-[22ch]">
        {label}
      </p>
      <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
        {sublabel}
      </p>
    </div>
  );
}
