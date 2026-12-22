import { Accordion } from "@/components/ui/Accordion";
import type { FaqRecord } from "@/types/database";

export function FaqAccordion({ faqs }: { faqs: FaqRecord[] }) {
  return (
    <Accordion
      name="faq"
      items={faqs.map((faq) => ({ id: faq.id, title: faq.question, content: faq.answer }))}
    />
  );
}
