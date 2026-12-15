"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqRecord } from "@/types/database";
import { cn } from "@/lib/utils";

export function FaqAccordion({ faqs }: { faqs: FaqRecord[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  if (faqs.length === 0) return null;

  return (
    <div className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA]">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#125D60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]"
            >
              <span className="text-[16px] font-medium text-[#1D211F] sm:text-[17px]">
                {faq.question}
              </span>
              <span className="shrink-0 text-[#125D60]" aria-hidden="true">
                {isOpen ? (
                  <Minus className="h-4 w-4 stroke-[1.75]" />
                ) : (
                  <Plus className="h-4 w-4 stroke-[1.75]" />
                )}
              </span>
            </button>
            <div
              className={cn(
                "overflow-hidden transition-[max-height,opacity] duration-200 ease-out",
                isOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <p className="pb-5 pr-8 text-[15px] leading-relaxed text-[#626A65]">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
