"use client";

import { useRef, useState } from "react";
import { FIVE_ELEMENTS } from "@/data/elements";
import { cn } from "@/lib/utils";

const PANEL_ID = "panch-tatva-panel";
const tabId = (index: number) => `panch-tatva-tab-${index}`;

/** Panch Tatva tabs. Arrow keys, Home and End move between elements. */
export function PanchTatvaExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = FIVE_ELEMENTS[activeIndex] ?? FIVE_ELEMENTS[0]!;

  function onKeyDown(event: React.KeyboardEvent) {
    const last = FIVE_ELEMENTS.length - 1;
    const target = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setActiveIndex(target);
    tabs.current[target]?.focus();
  }

  return (
    <div className="overflow-hidden rounded-base border border-line bg-white">
      <div
        role="tablist"
        aria-label="Panch Tatva, the five traditional elements"
        onKeyDown={onKeyDown}
        className="grid grid-cols-5 divide-x divide-line border-b border-line"
      >
        {FIVE_ELEMENTS.map((element, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={element.name}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              id={tabId(index)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={PANEL_ID}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "flex min-h-16 flex-col items-center justify-center px-1 py-3 transition-colors focus-visible:-outline-offset-4 md:items-start md:px-6 md:py-4",
                selected ? "bg-teal text-white focus-visible:outline-white" : "hover:bg-ivory"
              )}
            >
              <span className="text-sm font-semibold md:text-lg">{element.name}</span>
              <span className={cn("text-xs md:text-sm", selected ? "text-on-teal" : "text-muted")}>
                {element.english}
              </span>
            </button>
          );
        })}
      </div>

      <div id={PANEL_ID} role="tabpanel" aria-labelledby={tabId(activeIndex)}>
      <dl key={active.name} className="fade grid gap-6 p-5 md:grid-cols-5 md:p-6">
        <div className="md:col-span-2">
          <dt className="type-caption text-muted">Primary direction</dt>
          <dd className="type-item mt-1">{active.direction}</dd>
        </div>
        <div className="md:col-span-3">
          <dt className="type-caption text-muted">Traditional association</dt>
          <dd className="type-item mt-1 max-w-[44ch] font-medium">{active.association}</dd>
        </div>
      </dl>
      </div>
    </div>
  );
}
