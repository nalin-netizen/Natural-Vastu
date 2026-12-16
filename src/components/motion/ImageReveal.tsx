"use client";

import type { ReactNode } from "react";
import { useInViewOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Architectural masked image reveal (clip-path inset + gentle 1.04 -> 1.00 settle).
 * Distinct from text fade-ups to maintain section-to-section motion variety.
 */
export function ImageReveal({
  children,
  className,
  delayMs = 0,
}: ImageRevealProps) {
  const { ref, isVisible, hydrated } = useInViewOnce<HTMLDivElement>();
  const shown = !hydrated || isVisible;

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <div
        className="relative h-full w-full will-change-[clip-path,transform]"
        style={{
          clipPath: shown ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 4% 0%)",
          transform: shown ? "scale(1)" : "scale(1.035)",
          transition: `clip-path 760ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 760ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
