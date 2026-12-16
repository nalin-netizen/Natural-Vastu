"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useInViewOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

const steps = [
  {
    num: "01",
    title: "Initial discussion",
    detail:
      "Tell us your property type, city, and primary questions via our consultation form or direct desk.",
  },
  {
    num: "02",
    title: "Property assessment",
    detail:
      "Directional alignment, floor plan zoning, natural light, and room usage are reviewed carefully.",
  },
  {
    num: "03",
    title: "Personalized recommendations",
    detail:
      "Practical layout adjustments, colour notes, or non-demolition remedies suited to your premises.",
  },
  {
    num: "04",
    title: "Implementation guidance",
    detail:
      "Clear priority steps and follow-up support so recommendations can be applied thoughtfully.",
  },
];

export function ConsultationProcess() {
  const [openStep, setOpenStep] = useState<string>("01");
  const { ref, isVisible, hydrated } = useInViewOnce<HTMLDivElement>();
  const activeIdx = Math.max(
    0,
    steps.findIndex((s) => s.num === openStep)
  );
  const progressPercent = ((activeIdx + 1) / steps.length) * 100;

  return (
    <div ref={ref} className="relative border-t border-[#D9DEDA]">
      {/* Desktop: Viewport-triggered subtle architectural connecting progress track */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden h-[2px] w-full overflow-hidden bg-[#D9DEDA]/50 lg:block"
      >
        <div
          className="h-full bg-[#125D60] transition-[width] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width: !hydrated || isVisible ? `${progressPercent}%` : "0%",
          }}
        />
      </div>

      <div className="grid grid-cols-1 divide-y divide-[#D9DEDA] lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:border-b lg:border-[#D9DEDA]">
        {steps.map((step, idx) => {
          const isOpen = openStep === step.num;
          const isCompletedOrActive = idx <= activeIdx;
          return (
            <div key={step.num} className="relative">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={`${isOpen ? "Collapse" : "Expand"} step ${step.num}: ${step.title}`}
                onClick={() => setOpenStep(step.num)}
                className={cn(
                  "flex w-full items-start justify-between gap-4 py-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] lg:px-5 lg:py-6",
                  isOpen
                    ? "bg-[#F8F7F4]/70 text-[#202422] lg:bg-[#F8F7F4]"
                    : "text-[#626A65] hover:text-[#202422]"
                )}
              >
                <div>
                  <span
                    className={cn(
                      "text-[13px] font-semibold tabular-nums transition-colors duration-200",
                      isCompletedOrActive ? "text-[#125D60]" : "text-[#626A65]"
                    )}
                  >
                    {step.num}
                  </span>
                  <h3 className="mt-2 text-[17px] font-medium text-[#202422]">
                    {step.title}
                  </h3>
                </div>
                <ChevronDown
                  className={cn(
                    "mt-1 h-4 w-4 shrink-0 text-[#626A65] transition-transform duration-200 lg:hidden",
                    isOpen && "rotate-180 text-[#125D60]"
                  )}
                  aria-hidden="true"
                />
              </button>

              {/* Mobile: smooth animated accordion + left spine indicator */}
              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-250 ease-out lg:hidden",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="mb-5 ml-0.5 border-l-2 border-[#125D60] pl-3.5 text-[14px] leading-relaxed text-[#626A65]">
                    {step.detail}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hidden items-baseline justify-between gap-8 border-b border-[#D9DEDA] bg-[#F8F7F4] px-5 py-5 lg:flex">
        {steps
          .filter((s) => s.num === openStep)
          .map((active) => (
            <div key={active.num} className="nv-fade-swap flex items-baseline gap-6">
              <span className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase tabular-nums">
                Stage {active.num}
              </span>
              <p className="text-[15px] leading-relaxed text-[#202422]">
                {active.detail}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}
