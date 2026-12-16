"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ParallaxMediaProps {
  children: ReactNode;
  maxShiftPx?: number;
  className?: string;
}

/**
 * Restrained desktop-only differential parallax layer (max 18-32px).
 * Automatically disabled on mobile/tablet (< 1024px) and prefers-reduced-motion.
 */
export function ParallaxMedia({
  children,
  maxShiftPx = 24,
  className,
}: ParallaxMediaProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const container = containerRef.current;
      const inner = innerRef.current;
      if (!container || !inner) return;

      if (!mqDesktop.matches) {
        inner.style.transform = "";
        return;
      }

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerRatio = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.max(-1, Math.min(1, centerRatio));
      const shift = clamped * maxShiftPx;

      inner.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    mqDesktop.addEventListener("change", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      mqDesktop.removeEventListener("change", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [maxShiftPx, reducedMotion]);

  return (
    <div ref={containerRef} className={cn(className)}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
