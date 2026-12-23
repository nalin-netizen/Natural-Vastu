import { Plus } from "lucide-react";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

/** Native disclosure list: keyboard and screen-reader support come from the browser. */
export function Accordion({ items, name }: { items: AccordionItem[]; name: string }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.id} name={name} className="disclosure group border-b border-line">
          <summary className="flex min-h-14 list-none items-center justify-between gap-6 py-4 leading-snug font-semibold transition-colors group-open:text-teal hover:text-teal [&::-webkit-details-marker]:hidden">
            {item.title}
            <Plus
              className="size-5 shrink-0 stroke-[1.5] text-teal transition-transform group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <div className="type-small max-w-[68ch] pb-6 text-muted">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
