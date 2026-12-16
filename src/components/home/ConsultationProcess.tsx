"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    num: "01",
    title: "Share your requirements",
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

  return (
    <div className="border-t border-[#D9DEDA]">
      <div className="grid grid-cols-1 divide-y divide-[#D9DEDA] lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:border-b lg:border-[#D9DEDA]">
        {steps.map((step) => {
          const isOpen = openStep === step.num;
          return (
            <div key={step.num} className="relative">
              {isOpen && (
                <span
                  aria-hidden="true"
                  className="hidden lg:block lg:absolute lg:top-0 lg:right-0 lg:left-0 lg:h-[2px] lg:bg-[#125D60]"
                />
              )}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-label={`${isOpen ? "Collapse" : "Expand"} step ${step.num}: ${step.title}`}
                onClick={() => setOpenStep(step.num)}
                className={cn(
                  "flex w-full items-start justify-between gap-4 py-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] lg:px-5 lg:py-6",
                  isOpen ? "text-[#1D211F]" : "text-[#626A65] hover:text-[#1D211F]"
                )}
              >
                <div>
                  <span
                    className={cn(
                      "font-editorial text-[20px] tabular-nums",
                      isOpen ? "text-[#125D60]" : "text-[#626A65]"
                    )}
                  >
                    {step.num}
                  </span>
                  <h3 className="mt-2 text-[17px] font-medium text-[#1D211F]">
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

              {/* Mobile inline detail */}
              {isOpen && (
                <p className="pb-5 text-[14px] leading-relaxed text-[#626A65] lg:hidden">
                  {step.detail}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop clean ruled explanation bar */}
      <div className="hidden items-baseline justify-between gap-8 border-b border-[#D9DEDA] bg-[#F7F6F2]/70 px-5 py-5 lg:flex">
        {steps
          .filter((s) => s.num === openStep)
          .map((active) => (
            <div key={active.num} className="nv-fade-swap flex items-baseline gap-6">
              <span className="text-[12px] font-medium tracking-wider text-[#125D60] uppercase">
                Stage {active.num}
              </span>
              <p className="text-[15px] leading-relaxed text-[#1D211F]">
                {active.detail}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}
