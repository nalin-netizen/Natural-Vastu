"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/motion";

interface HeroDepthStageProps {
  textSlot: ReactNode;
  imageSlot: ReactNode;
}

/**
 * V11 Hero Scroll Depth Wrapper.
 * Applies subtle 2.5D depth over the first ~65vh of scroll on desktop only:
 * - image: translateY 0 -> 5vh, scale 1 -> 1.015
 * - text: translateY 0 -> -2vh
 * Disabled on mobile (< 1024px) and prefers-reduced-motion. Zero React re-renders during scroll.
 */
export function HeroDepthStage({ textSlot, imageSlot }: HeroDepthStageProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    const mqDesktop = window.matchMedia("(min-width: 1024px)");

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const textEl = textRef.current;
      const imageEl = imageRef.current;
      if (!textEl || !imageEl) return;

      if (!mqDesktop.matches) {
        textEl.style.transform = "";
        imageEl.style.transform = "";
        return;
      }

      const maxScroll = Math.max(1, window.innerHeight * 0.65);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      const imageShiftVh = progress * 5;
      const imageScale = 1 + progress * 0.015;
      const textShiftVh = progress * -2;

      imageEl.style.transform = `translate3d(0, ${imageShiftVh.toFixed(3)}vh, 0) scale(${imageScale.toFixed(4)})`;
      textEl.style.transform = `translate3d(0, ${textShiftVh.toFixed(3)}vh, 0)`;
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
  }, [reducedMotion]);

  return (
    <div
      ref={sectionRef}
      className="grid w-full grid-cols-1 lg:min-h-[78svh] lg:grid-cols-12"
    >
      <div
        ref={textRef}
        className="flex flex-col justify-center px-[18px] pt-10 pb-9 will-change-transform sm:px-8 sm:pt-12 sm:pb-11 lg:col-span-5 lg:pt-14 lg:pr-10 lg:pb-20 lg:pl-[max(56px,calc((100vw-1400px)/2+56px))] xl:pr-14"
      >
        {textSlot}
      </div>

      <div className="relative min-h-[320px] w-full overflow-hidden border-t border-[#D9DEDA] bg-[#EAE8E2] sm:min-h-[420px] lg:col-span-7 lg:min-h-full lg:border-t-0 lg:border-l">
        <div
          ref={imageRef}
          className="relative h-full w-full will-change-transform"
        >
          {imageSlot}
        </div>
      </div>
    </div>
  );
}
