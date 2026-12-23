"use client";

import { polar, sector } from "@/components/illustrations/geometry";
import { useDirection } from "@/components/learning/useDirection";
import { DIRECTION_COLOURS } from "@/data/direction-colours";
import { DIRECTION_ZONES } from "@/lib/direction-zones";
import { cn } from "@/lib/utils";

const rings: [inner: number, outer: number][] = [
  [156, 196],
  [114, 156],
  [72, 114],
];

/** Direction colour wheel with the palette of the chosen direction beside it. */
export function ColourExplorer() {
  const { index, setIndex, buttons, onKeyDown, zone } = useDirection(5);
  const palette = DIRECTION_COLOURS[zone.id];

  return (
    <div className="grid items-center gap-x-8 gap-y-8 md:grid-cols-2 lg:gap-x-20">
      <div
        role="group"
        aria-label="Choose a direction to see its colours"
        onKeyDown={onKeyDown}
        className="relative mx-auto aspect-square w-full max-w-[480px]"
      >
        <svg viewBox="-24 -24 448 448" aria-hidden="true" className="absolute inset-0 size-full">
          {DIRECTION_ZONES.map((item, position) =>
            rings.map(([inner, outer], ring) => (
              <path
                key={`${item.id}-${ring}`}
                d={sector(200, inner, outer, item.degrees)}
                fill={DIRECTION_COLOURS[item.id].swatches[ring]}
                stroke="#fff"
                strokeWidth="1.5"
                className="cursor-pointer"
                onClick={() => setIndex(position)}
              />
            ))
          )}
          <path d={sector(200, 72, 196, zone.degrees)} fill="none" className="stroke-teal" strokeWidth="3" />
          <circle cx="200" cy="200" r="66" className="fill-white stroke-line" />
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <span className="font-semibold">{zone.sanskrit}</span>
        </div>
        {DIRECTION_ZONES.map((item, position) => {
          const [x, y] = polar(50, 47, item.degrees);
          return (
            <button
              key={item.id}
              ref={(node) => {
                buttons.current[position] = node;
              }}
              type="button"
              aria-pressed={position === index}
              aria-label={`${item.shortLabel}: ${item.label}, ${item.sanskrit}`}
              onClick={() => setIndex(position)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={cn(
                "absolute grid size-11 -translate-1/2 place-content-center rounded-full border text-sm font-semibold transition-colors",
                position === index ? "border-teal bg-teal text-white" : "border-line bg-white hover:border-teal"
              )}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        <div key={zone.id} className="fade">
          <h3 className="type-section">{zone.label}</h3>
          <p className="mt-2 text-muted">{palette.names}</p>
          <ul className="mt-6 grid grid-cols-3 border border-line" aria-label={`Sample tones: ${palette.names}`}>
            {palette.swatches.map((swatch) => (
              <li key={swatch} className="h-28 md:h-40" style={{ background: swatch }} />
            ))}
          </ul>
        </div>
        <p className="type-caption mt-5 max-w-[56ch] text-muted">
          One commonly taught set of associations, shown as an educational example. Schools of Vastu
          differ, and advice for your rooms also considers their use, light and existing finishes.
        </p>
      </div>
    </div>
  );
}
