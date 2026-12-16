"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Centralized V10.0 Motion System Tokens
 * Keep motion architectural, calm, and hardware-accelerated (transform/opacity/clip-path).
 */
export const MOTION_DURATION = {
  fast: 150, // 120–180ms micro-interactions
  standard: 250, // 200–300ms UI controls & drawers
  image: 500, // 400–600ms photo transitions & subtle scale
  reveal: 700, // 600–800ms architectural section & photo reveals
  hero: 950, // 800–1200ms hero choreography
} as const;

export const MOTION_EASING = {
  easeOut: "cubic-bezier(0.22, 1, 0.36, 1)",
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

/**
 * React hook returning true when the user has enabled `prefers-reduced-motion: reduce`.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
    };

    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/**
 * One-shot viewport intersection observer that never leaves content permanently hidden.
 * Above-the-fold and reduced-motion views resolve immediately; scrolled views reveal once.
 */
export function useInViewOnce<T extends HTMLElement>(options?: {
  rootMargin?: string;
  threshold?: number;
}): { ref: React.RefObject<T | null>; isVisible: boolean; hydrated: boolean } {
  const ref = useRef<T | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const rootMargin = options?.rootMargin ?? "0px 0px -40px 0px";
  const threshold = options?.threshold ?? 0.08;

  useEffect(() => {
    setHydrated(true);
    const el = ref.current;
    if (!el || reducedMotion || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    const alreadyInOrPastViewport = rect.top <= window.innerHeight * 0.96;
    if (alreadyInOrPastViewport) {
      setIsVisible(true);
      return;
    }

    setIsVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);

    // Safety guarantee: never allow an element to stay hidden if scroll listeners don't fire
    const safetyTimer = window.setTimeout(() => {
      setIsVisible(true);
      observer.disconnect();
    }, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [reducedMotion, rootMargin, threshold]);

  return { ref, isVisible: reducedMotion ? true : isVisible, hydrated };
}
