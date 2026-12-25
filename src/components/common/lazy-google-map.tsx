"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { Button } from "@/components/ui/button";

export function LazyGoogleMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-w-0 h-72 w-full overflow-hidden border border-[#CBD5E1] bg-[#F8FAFC] rounded-sm sm:h-80"
    >
      {shouldLoad ? (
        <iframe
          title={`Mapa da loja física — ${COMPANY.address.full}`}
          src={COMPANY.address.googleMapsEmbedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center p-6 text-center industrial-grid-bg">
          <MapPin className="h-6 w-6 text-[#111827]" />
          <p className="mt-2 text-sm font-semibold text-[#111827]">
            {COMPANY.address.full}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => setShouldLoad(true)}
          >
            Carregar mapa interativo
          </Button>
        </div>
      )}
    </div>
  );
}
