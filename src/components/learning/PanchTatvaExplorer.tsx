"use client";

import { useState } from "react";
import { FIVE_ELEMENTS } from "@/data/elements";
import { cn } from "@/lib/utils";

/**
 * Interactive Panch Tatva (Five Elements) overview for educational clarity.
 */
export function PanchTatvaExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = FIVE_ELEMENTS[activeIndex] ?? FIVE_ELEMENTS[0]!;

  return (
    <div className="border border-line bg-white">
      <div
        role="tablist"
        aria-label="Panch Tatva, the five traditional elements"
        className="grid grid-cols-2 border-b border-line sm:grid-cols-5"
      >
        {FIVE_ELEMENTS.map((element, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={element.name}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "flex flex-col items-start border-b border-line px-5 py-4 text-left transition-colors sm:border-r sm:border-b-0 sm:last:border-r-0",
                selected
                  ? "bg-teal text-white"
                  : "bg-white text-ink hover:bg-ivory"
              )}
            >
              <span className={cn("text-xs tabular-nums", selected ? "text-on-teal" : "text-muted")}>
                0{index + 1}
              </span>
              <span className="mt-1 text-base font-semibold">{element.name}</span>
              <span className={cn("text-xs", selected ? "text-on-teal" : "text-muted")}>
                {element.english}
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="grid gap-6 p-6 md:grid-cols-12 md:items-center md:p-8">
        <div className="md:col-span-5">
          <p className="eyebrow text-teal">Primary Direction</p>
          <p className="type-sub mt-1">{active.direction}</p>
        </div>
        <div className="md:col-span-7">
          <p className="eyebrow text-muted">Traditional Spatial Association</p>
          <p className="mt-1.5 max-w-[54ch] text-base text-ink">{active.association}</p>
        </div>
      </div>
    </div>
  );
}
