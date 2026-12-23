import { ChevronLeft, ChevronRight } from "lucide-react";
import { DIRECTION_ZONES } from "@/lib/direction-zones";
import { cn } from "@/lib/utils";

const stepClass =
  "grid size-11 place-items-center rounded-base text-teal transition-colors hover:bg-teal/8";

/**
 * Name, meaning and association of the selected direction. All eight share one grid cell, so the
 * space is always that of the longest and nothing below moves when the selection changes.
 */
export function DirectionInformation({
  index,
  onStep,
  className,
}: {
  index: number;
  onStep: (step: 1 | -1) => void;
  className?: string;
}) {
  const zone = DIRECTION_ZONES[index]!;

  return (
    <div className={cn("border-t border-line pt-2", className)}>
      <div className="flex items-center justify-between gap-4">
        <p className="type-caption text-muted">Select a direction to discover more.</p>
        <div className="-mr-3 flex items-center">
          <button type="button" aria-label="Previous direction" onClick={() => onStep(-1)} className={stepClass}>
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <span className="type-caption text-muted tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(DIRECTION_ZONES.length).padStart(2, "0")}
          </span>
          <button type="button" aria-label="Next direction" onClick={() => onStep(1)} className={stepClass}>
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="grid">
        {DIRECTION_ZONES.map((item, position) => (
          <div
            key={item.id}
            data-active={position === index}
            className="direction-note [grid-area:1/1]"
          >
            <p>
              <span className="type-item">{item.label}</span>
              <span className="type-small ml-3 text-teal">{item.sanskrit}</span>
              <span className="type-small ml-3 text-muted tabular-nums">{item.degrees}°</span>
            </p>
            <p className="mt-1">{item.traditionalFocus}</p>
            <p className="type-small mt-1 text-muted">Traditionally associated with: {item.association}</p>
          </div>
        ))}
      </div>
      <p role="status" className="sr-only">
        {zone.label}, {zone.sanskrit}, {zone.degrees} degrees. {zone.traditionalFocus}. Traditionally
        associated with: {zone.association}.
      </p>
    </div>
  );
}
