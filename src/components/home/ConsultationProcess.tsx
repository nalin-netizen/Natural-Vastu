"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Compass, MessageSquare, SlidersHorizontal } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const steps = [
  {
    num: "01",
    threshold: 0.15,
    Icon: MessageSquare,
    title: "Initial Discussion",
    detail:
      "Share your property type, city, and primary questions directly with our consultancy desk.",
  },
  {
    num: "02",
    threshold: 0.38,
    Icon: Compass,
    title: "Property Assessment",
    detail:
      "Directional alignment, floor plan zoning, natural light, and room usage are reviewed carefully.",
  },
  {
    num: "03",
    threshold: 0.62,
    Icon: SlidersHorizontal,
    title: "Personalized Recommendations",
    detail:
      "Practical layout adjustments, colour notes, or non-demolition remedies suited to your premises.",
  },
  {
    num: "04",
    threshold: 0.85,
    Icon: CheckCircle2,
    title: "Implementation Guidance",
    detail:
      "Clear priority steps and follow-up support so recommendations are applied thoughtfully.",
  },
];

/**
 * V12 Consultation Process Timeline:
 * - Architectural connecting line animates progressively on scroll (scaleX desktop, scaleY mobile)
 * - Each stage pairs number, minimal 1.5px line icon, short title, and concise description
 */
export function ConsultationProcess() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0.25);
  const [manualActiveIdx, setManualActiveIdx] = useState<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      const raw = (vh * 0.82 - rect.top) / (vh * 0.55 + rect.height * 0.4);
      const clamped = Math.max(0.15, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const effectiveScale =
    manualActiveIdx !== null
      ? Math.max(0.25, (manualActiveIdx + 1) / steps.length)
      : Math.min(1, Math.max(0.15, (scrollProgress - 0.15) / 0.7 + 0.15));

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop: Horizontal four-column timeline with scaleX progress line */}
      <div className="hidden lg:block">
        <div
          aria-hidden="true"
          className="relative h-[2px] w-full bg-[#D9DEDA]"
        >
          <div
            className="h-full w-full origin-left bg-[#125D60] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `scaleX(${reducedMotion ? 1 : effectiveScale.toFixed(3)})`,
            }}
          />
        </div>

        <div className="grid grid-cols-4 divide-x divide-[#D9DEDA] border-b border-[#D9DEDA]">
          {steps.map((step, idx) => {
            const isActivated =
              manualActiveIdx !== null
                ? idx <= manualActiveIdx
                : scrollProgress >= step.threshold || reducedMotion;
            const isFocused = manualActiveIdx === idx;
            const StepIcon = step.Icon;

            return (
              <button
                key={step.num}
                type="button"
                onClick={() =>
                  setManualActiveIdx((prev) => (prev === idx ? null : idx))
                }
                className={cn(
                  "group relative flex flex-col items-start px-6 py-7 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60]",
                  isFocused ? "bg-[#F8F7F4]" : "bg-white hover:bg-[#F8F7F4]/65"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -top-[5px] left-6 h-2 w-2 rounded-full border transition-colors duration-200",
                    isActivated
                      ? "border-[#125D60] bg-[#125D60]"
                      : "border-[#D9DEDA] bg-white"
                  )}
                />

                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={cn(
                      "text-[13px] font-semibold tabular-nums transition-colors duration-200",
                      isActivated ? "text-[#125D60]" : "text-[#626A65]"
                    )}
                  >
                    {step.num}
                  </span>
                  <StepIcon
                    className={cn(
                      "h-4 w-4 stroke-[1.5] transition-colors duration-200",
                      isActivated ? "text-[#125D60]" : "text-[#626A65]"
                    )}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 text-[18px] font-semibold text-[#202422]">
                  {step.title}
                </h3>

                <p className="mt-2 text-[14px] leading-relaxed text-[#626A65]">
                  {step.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet: Vertical timeline with scaleY progress line */}
      <div className="relative pl-6 lg:hidden">
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-1.5 w-[2px] bg-[#D9DEDA]"
        >
          <div
            className="h-full w-full origin-top bg-[#125D60] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `scaleY(${reducedMotion ? 1 : effectiveScale.toFixed(3)})`,
            }}
          />
        </div>

        <div className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA]">
          {steps.map((step, idx) => {
            const isActivated =
              manualActiveIdx !== null
                ? idx <= manualActiveIdx
                : scrollProgress >= step.threshold || reducedMotion;
            const StepIcon = step.Icon;

            return (
              <div key={step.num} className="relative py-5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-6.5 -left-[22px] h-2.5 w-2.5 rounded-full border transition-colors duration-200",
                    isActivated
                      ? "border-[#125D60] bg-[#125D60]"
                      : "border-[#D9DEDA] bg-white"
                  )}
                />
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "text-[12.5px] font-semibold tabular-nums",
                      isActivated ? "text-[#125D60]" : "text-[#626A65]"
                    )}
                  >
                    {step.num}
                  </span>
                  <StepIcon
                    className={cn(
                      "h-4 w-4 stroke-[1.5]",
                      isActivated ? "text-[#125D60]" : "text-[#626A65]"
                    )}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-1.5 text-[17px] font-semibold text-[#202422]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#626A65]">
                  {step.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
