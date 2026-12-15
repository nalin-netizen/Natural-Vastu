"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { FaqRecord } from "@/types/database";

export function FaqAccordion({ faqs }: { faqs: FaqRecord[] }) {
  return (
    <Accordion.Root
      type="single"
      collapsible
      className="divide-y divide-[#DDE2DF] border-y border-[#DDE2DF]"
    >
      {faqs.map((faq) => (
        <Accordion.Item key={faq.id} value={faq.id} className="py-1">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left text-[16.5px] font-medium text-[#202422] transition-colors hover:text-[#125D60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]">
              <span>{faq.question}</span>
              <Plus
                className="h-4 w-4 shrink-0 text-[#125D60] transition-transform duration-200 group-data-[state=open]:rotate-45"
                aria-hidden="true"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden pr-8 pb-5 text-[15px] leading-relaxed text-[#606762]">
            {faq.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
