"use client";

import { useState } from "react";
import { DirectionalPlan } from "@/components/illustrations/DirectionalPlan";
import { DIRECTIONAL_PLANS } from "@/data/directional-plans";
import type { ZoneId } from "@/lib/direction-zones";
import { cn } from "@/lib/utils";

/** Numbered plan with a key. Choosing a line in the key tints that region of the plan. */
export function PlanReader({ planId }: { planId: string }) {
  const [active, setActive] = useState<ZoneId | null>(null);
  const plan = DIRECTIONAL_PLANS[planId];
  if (!plan) return null;

  return (
    <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-16">
      <figure className="mx-auto w-full max-w-[560px] md:sticky md:top-28">
        <DirectionalPlan
          plan={plan}
          numbered
          open={planId === "plot-property"}
          highlight={active ? [active] : []}
          className="w-full"
        />
        <figcaption className="type-caption text-muted">
          Teaching diagram, not a client&apos;s property. Placement varies with the actual plan.
        </figcaption>
      </figure>
      <ol className="border-t border-line">
        {plan.rooms.map((room, index) => {
          const selected = room.zone === active;
          return (
            <li key={room.zone} className="border-b border-line">
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(selected ? null : room.zone)}
                className={cn(
                  "grid min-h-14 w-full grid-cols-[2.25rem_1fr] items-baseline py-3 text-left transition-colors hover:text-teal",
                  selected && "text-teal"
                )}
              >
                <span className="font-semibold text-teal tabular-nums">{index + 1}</span>
                <span className="lg:grid lg:grid-cols-[2fr_3fr] lg:gap-x-6">
                  <span className="block font-semibold">{room.label}</span>
                  <span className="type-small block text-muted">{room.note}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
