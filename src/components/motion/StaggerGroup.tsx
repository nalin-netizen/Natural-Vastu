"use client";

import { Children, type ReactNode } from "react";
import { useInViewOnce } from "@/lib/motion";

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerMs?: number;
}

/**
 * Restrained one-shot stagger wrapper for small lists/grids.
 * Caps per-item delay cleanly so later items never stall.
 */
export function StaggerGroup({
  children,
  className,
  staggerMs = 60,
}: StaggerGroupProps) {
  const { ref, isVisible, hydrated } = useInViewOnce<HTMLDivElement>();
  const shown = !hydrated || isVisible;
  const items = Children.toArray(children);

  return (
    <div ref={ref} className={className}>
      {items.map((child, idx) => {
        const delay = Math.min(idx * staggerMs, 360);
        return (
          <div
            key={idx}
            className="will-change-[opacity,transform]"
            style={{
              opacity: shown ? 1 : 0,
              transform: shown ? "translate3d(0, 0, 0)" : "translate3d(0, 12px, 0)",
              transition: `opacity 540ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 540ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
            }}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
}
