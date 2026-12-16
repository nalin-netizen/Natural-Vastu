"use client";

import type { ReactNode } from "react";
import { useInViewOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  distance?: "sm" | "md";
}

/**
 * Editorial scroll-reveal wrapper.
 * Moves subtly along Y (transform + opacity) once when entering the viewport,
 * never traps content hidden on reduced-motion or static renders.
 */
export function Reveal({
  children,
  className,
  delayMs = 0,
  distance = "md",
}: RevealProps) {
  const { ref, isVisible, hydrated } = useInViewOnce<HTMLDivElement>();

  const hiddenTransform =
    distance === "sm" ? "translate3d(0, 10px, 0)" : "translate3d(0, 12px, 0)";

  return (
    <div
      ref={ref}
      className={cn("will-change-[opacity,transform]", className)}
      style={{
        opacity: !hydrated || isVisible ? 1 : 0,
        transform: !hydrated || isVisible ? "translate3d(0, 0, 0)" : hiddenTransform,
        transition: `opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 520ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}
