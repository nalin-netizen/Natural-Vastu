"use client";

import { useState } from "react";
import { TextLink } from "@/components/ui/Button";
import { DIRECTION_ZONES, type DirectionZone } from "@/lib/direction-zones";
import { cn } from "@/lib/utils";

const CELL = 96;

/**
 * Interactive 8-direction floor plan and compass explorer.
 * Educational traditional Vastu overview; avoids predictive claims.
 */
export function DirectionExplorer() {
  const [active, setActive] = useState<DirectionZone>(DIRECTION_ZONES[0]!);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div
          role="group"
          aria-label="Choose a cardinal or ordinal direction"
          className="relative grid aspect-square w-full max-w-[420px] grid-cols-3 grid-rows-3 border-t border-l border-field bg-white"
        >
          {Array.from({ length: 9 }, (_, index) => {
            const zone = DIRECTION_ZONES.find(
              ({ gridCell: [column, row] }) => row * 3 + column === index
            );
            if (!zone) {
              return (
                <div
                  key="centre"
                  className="flex min-h-0 flex-col items-center justify-center border-r border-b border-field bg-ivory/60"
                >
                  <svg viewBox={`0 0 ${CELL} ${CELL}`} className="size-3/5" aria-hidden="true">
                    <circle cx="48" cy="48" r="34" className="stroke-line" strokeWidth="1.25" fill="none" />
                    <path d="M48 12v72M12 48h72" className="stroke-line" strokeWidth="1.5" />
                    <path
                      d="M48 14l7 34h-14z"
                      className="fill-teal transition-transform duration-300"
                      style={{
                        transform: `rotate(${active.degrees}deg)`,
                        transformOrigin: "48px 48px",
                      }}
                    />
                    <circle cx="48" cy="48" r="4" className="fill-ink" />
                  </svg>
                  <span className="text-[11px] font-medium tracking-wider text-muted uppercase">
                    {active.degrees}°
                  </span>
                </div>
              );
            }
            const selected = zone.id === active.id;
            return (
              <button
                key={zone.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(zone)}
                className={cn(
                  "flex flex-col items-center justify-center border-r border-b border-field p-2 transition-colors hover:bg-ivory focus-visible:z-10",
                  selected && "bg-teal text-white hover:bg-teal"
                )}
              >
                <span className="text-base font-semibold tracking-tight">{zone.shortLabel}</span>
                <span
                  className={cn(
                    "mt-0.5 text-[11px]",
                    selected ? "text-on-teal" : "text-muted"
                  )}
                >
                  {zone.degrees}°
                </span>
                <span className="sr-only">, {zone.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" className="border-t border-line pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
        <div key={active.id} className="fade">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow text-teal">Direction {active.shortLabel}</span>
            <span className="text-xs font-medium text-muted tabular-nums">
              {active.degrees}° Azimuth
            </span>
          </div>
          <h3 className="type-sub mt-2">{active.label}</h3>
          <p className="mt-2 font-medium text-teal">{active.traditionalFocus}</p>
          <p className="mt-4 max-w-[56ch] text-muted">{active.spatialGuidance}</p>
          <div className="mt-6 border-t border-line pt-4">
            <p className="type-caption font-semibold text-ink uppercase tracking-wider">
              Architectural observation
            </p>
            <p className="type-small mt-1 max-w-[54ch] text-muted">{active.architecturalNote}</p>
          </div>
          <TextLink href="/book-consultation" className="mt-6">
            Discuss your floor plan
          </TextLink>
        </div>
      </div>
    </div>
  );
}
