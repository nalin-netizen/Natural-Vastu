"use client";

import { DirectionalPlan } from "@/components/illustrations/DirectionalPlan";
import { polar, sector } from "@/components/illustrations/geometry";
import { useDirection } from "@/components/learning/useDirection";
import { TextLink } from "@/components/ui/Button";
import { DIRECTIONAL_PLANS } from "@/data/directional-plans";
import { DIRECTION_ZONES } from "@/lib/direction-zones";
import { cn } from "@/lib/utils";

const home = DIRECTIONAL_PLANS.residential!;

/**
 * Compass of eight directions. Choosing one turns the needle, explains the direction and tints
 * its region on a teaching plan. Works by pointer, touch, Tab and arrow keys.
 */
export function CompassExplorer({ action }: { action: { href: string; label: string } }) {
  const { index, setIndex, buttons, onKeyDown, zone } = useDirection();

  return (
    <div className="grid items-center gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-12">
      <div
        role="group"
        aria-label="Choose a direction"
        onKeyDown={onKeyDown}
        className="relative mx-auto aspect-square w-full max-w-[440px] lg:col-span-5"
      >
        <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className="absolute inset-0 size-full">
          <circle cx="200" cy="200" r="198" fill="#fff" stroke="var(--color-line)" />
          {DIRECTION_ZONES.map((item, position) => (
            <path
              key={item.id}
              d={sector(200, 104, 190, item.degrees)}
              onClick={() => setIndex(position)}
              className={cn(
                "cursor-pointer stroke-line transition-colors duration-200",
                position === index ? "fill-teal" : "fill-white hover:fill-sand"
              )}
            />
          ))}
          {Array.from({ length: 36 }, (_, tick) => {
            const [x1, y1] = polar(200, 198, tick * 10);
            const [x2, y2] = polar(200, 192, tick * 10);
            return <path key={tick} d={`M${x1} ${y1}L${x2} ${y2}`} className="stroke-field" />;
          })}
          <circle cx="200" cy="200" r="104" className="fill-ivory stroke-line" />
          <g
            className="transition-transform duration-300 ease-standard"
            style={{ transform: `rotate(${zone.degrees}deg)`, transformOrigin: "200px 200px" }}
          >
            <path d="M200 106L212 200H188Z" className="fill-teal" />
            <path d="M200 294L212 200H188Z" className="fill-white stroke-brass" strokeWidth="1.5" />
          </g>
          <circle cx="200" cy="200" r="7" className="fill-white stroke-teal" strokeWidth="2" />
        </svg>
        {DIRECTION_ZONES.map((item, position) => {
          const [x, y] = polar(50, 36.75, item.degrees);
          const selected = position === index;
          return (
            <button
              key={item.id}
              ref={(node) => {
                buttons.current[position] = node;
              }}
              type="button"
              aria-pressed={selected}
              aria-label={`${item.shortLabel}: ${item.label}, ${item.sanskrit}`}
              onClick={() => setIndex(position)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={cn(
                "absolute grid size-14 -translate-1/2 place-content-center rounded-full text-center transition-colors",
                selected ? "text-white focus-visible:outline-white focus-visible:-outline-offset-4" : "text-ink"
              )}
            >
              <span className="text-lg leading-tight font-semibold">{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="lg:col-span-4">
        <div key={zone.id} className="fade md:min-h-[21rem]">
          <p className="text-sm text-muted tabular-nums">{zone.degrees}°</p>
          <h3 className="type-section mt-1">{zone.label}</h3>
          <p className="mt-1 text-teal">{zone.sanskrit}</p>
          <p className="type-item mt-5">{zone.traditionalFocus}</p>
          <p className="mt-2 max-w-[46ch] text-muted">{zone.spatialGuidance}</p>
          <dl className="type-small mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4">
            <div>
              <dt className="text-muted">Guardian</dt>
              <dd className="font-medium">{zone.guardian}</dd>
            </div>
            <div>
              <dt className="text-muted">Association</dt>
              <dd className="font-medium">{zone.association}</dd>
            </div>
          </dl>
        </div>
        <TextLink href={action.href} className="mt-5">
          {action.label}
        </TextLink>
      </div>

      <figure className="mx-auto w-full max-w-[340px] md:col-span-2 lg:col-span-3">
        <DirectionalPlan plan={home} highlight={[zone.id]} compact className="w-full" />
        <figcaption className="type-caption text-muted">
          Where it falls on a simple home plan. Illustrative only.
        </figcaption>
      </figure>
    </div>
  );
}
