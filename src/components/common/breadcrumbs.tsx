import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildBreadcrumbJsonLd, type BreadcrumbItem } from "@/lib/seo";
import { JsonLd } from "./json-ld";

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(items)} />
      <nav aria-label="Navegação estrutural" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.href} className="inline-flex items-center gap-1.5">
                {idx > 0 ? <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" /> : null}
                {isLast ? (
                  <span aria-current="page" className="text-[#111827] font-semibold">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.href} className="hover:text-[#111827] transition-colors">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
