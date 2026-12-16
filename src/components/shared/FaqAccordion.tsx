"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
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
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-[#125D60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]"
            >
              <span
                className={cn(
                  "text-[16px] transition-colors duration-200 sm:text-[17px]",
                  isOpen ? "font-semibold text-[#125D60]" : "font-medium text-[#202422]"
                )}
              >
                {faq.question}
              </span>
              <span className="shrink-0 text-[#125D60]" aria-hidden="true">
                <Plus
                  className={cn(
                    "h-4 w-4 stroke-[1.75] transition-transform duration-250 ease-out",
                    isOpen && "rotate-45"
                  )}
                />
              </span>
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-250 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-8 text-[15px] leading-relaxed text-[#626A65]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
