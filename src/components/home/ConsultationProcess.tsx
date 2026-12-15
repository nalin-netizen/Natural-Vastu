"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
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
  const [openStep, setOpenStep] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 border-t border-l border-[#D9DEDA] sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step) => {
        const isOpen = openStep === step.num;
        return (
          <div
            key={step.num}
            className="flex flex-col justify-between border-r border-b border-[#D9DEDA] bg-white p-6 transition-colors duration-200 hover:bg-[#F7F6F2]/50 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-medium text-[#125D60]">
                  {step.num}
                </span>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={`${isOpen ? "Collapse" : "Expand"} step ${step.num}: ${step.title}`}
                  onClick={() => setOpenStep(isOpen ? null : step.num)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#D9DEDA] text-[#1D211F] transition-colors hover:border-[#125D60] hover:text-[#125D60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]"
                >
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
              <h3 className="mt-4 text-[17.5px] font-medium text-[#1D211F]">
                {step.title}
              </h3>
            </div>

            <div
              className={cn(
                "overflow-hidden transition-[max-height,opacity,margin] duration-200",
                isOpen ? "mt-3 max-h-32 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <p className="text-[13.5px] leading-relaxed text-[#626A65]">
                {step.detail}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
