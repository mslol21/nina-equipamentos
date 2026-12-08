"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Animação pontual via GSAP respeitando `prefers-reduced-motion` e sem
 * ocultar conteúdo acima da dobra nem bloquear leitura em caso de falha.
 */
export function MotionReveal({ children, className, delay = 0 }: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 14, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          delay,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
