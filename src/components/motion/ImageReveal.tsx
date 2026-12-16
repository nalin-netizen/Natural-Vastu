"use client";

import type { ReactNode } from "react";
import { useInViewOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: "vertical" | "portrait";
}

/**
 * Architectural masked image reveal.
 * - "vertical": inset(0 0 100% 0) -> inset(0), 720ms
 * - "portrait": inset(8% 0 8% 0) -> inset(0) + scale(1.025 -> 1), 800ms
 */
export function ImageReveal({
  children,
  className,
  delayMs = 0,
  variant = "vertical",
}: ImageRevealProps) {
  const { ref, isVisible, hydrated } = useInViewOnce<HTMLDivElement>();
  const shown = !hydrated || isVisible;

  const hiddenClip =
    variant === "portrait" ? "inset(8% 0% 8% 0%)" : "inset(0% 0% 100% 0%)";
  const hiddenScale = variant === "portrait" ? "scale(1.025)" : "scale(1.03)";
  const duration = variant === "portrait" ? 800 : 720;

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <div
        className="relative h-full w-full will-change-[clip-path,transform]"
        style={{
          clipPath: shown ? "inset(0% 0% 0% 0%)" : hiddenClip,
          transform: shown ? "scale(1)" : hiddenScale,
          transition: `clip-path ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
