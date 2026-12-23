import { useState } from "react";
import { polar, sector, turnTo } from "@/components/illustrations/geometry";
import { DIRECTION_ZONES } from "@/lib/direction-zones";
import { cn } from "@/lib/utils";

const CENTRE = 300;
const TICKS = Array.from({ length: 72 }, (_, index) => index * 5);

/** Labels hang below their point, so the diagonals sit further out at the top and closer in at the bottom. */
const labelRadius = (degrees: number) =>
  degrees % 90 === 0 ? 229 : degrees === 45 || degrees === 315 ? 234 : 224;

/** Everything that never moves: the 9×9 grid, the rings, the degree scale and the north mark. */
function CompassScale() {
  return (
    <>
      <g stroke="var(--color-line)">
        {Array.from({ length: 10 }, (_, index) => {
          const at = 12 + index * 64;
          return <path key={at} d={`M${at} 12V588M12 ${at}H588`} />;
        })}
      </g>
      <path d="M300 12L588 300L300 588L12 300Z" stroke="var(--color-brass)" strokeOpacity="0.55" />
      <circle cx={CENTRE} cy={CENTRE} r="272" fill="var(--color-ivory)" stroke="var(--color-teal)" strokeWidth="1.5" />
      <circle cx={CENTRE} cy={CENTRE} r="256" stroke="var(--color-brass)" strokeOpacity="0.45" strokeWidth="0.75" />
      {TICKS.map((degrees) => {
        const main = degrees % 45 === 0;
        const [x1, y1] = polar(CENTRE, 272, degrees);
        const [x2, y2] = polar(CENTRE, main ? 259 : degrees % 15 === 0 ? 262 : 266, degrees);
        return (
          <path
            key={degrees}
            d={`M${x1} ${y1}L${x2} ${y2}`}
            stroke={main ? "var(--color-teal)" : "var(--color-field)"}
            strokeWidth={main ? 2.5 : 1}
          />
        );
      })}
      <path d="M300 2l9 22h-18z" fill="var(--color-brass)" />
    </>
  );
}

/** The needle turns behind the photograph; its teal point and brass tail show at the rim. */
function CompassNeedle({ rotation }: { rotation: number }) {
  return (
    <g className="compass-needle" style={{ transform: `rotate(${rotation}deg)` }}>
      <g className="compass-needle-entrance">
        <path d="M300 100L316 130V300H284V130Z" fill="var(--color-teal)" />
        <path d="M300 498L309 480V300H291V480Z" fill="var(--color-brass)" />
      </g>
    </g>
  );
}

/** Thin brass arc on the outer ring, following the needle a moment behind. */
function CompassArc({ rotation }: { rotation: number }) {
  const [x1, y1] = polar(CENTRE, 279, -19);
  const [x2, y2] = polar(CENTRE, 279, 19);
  return (
    <path
      className="direction-arc"
      style={{ transform: `rotate(${rotation}deg)` }}
      d={`M${x1} ${y1}A279 279 0 0 1 ${x2} ${y2}`}
      stroke="var(--color-brass)"
      strokeWidth="4"
      strokeLinecap="round"
    />
  );
}

/**
 * Eight-direction dial around a photograph (`children`). Pointer and touch use the sectors;
 * the buttons above them carry the names, focus and keyboard control.
 */
export function VastuCompass({
  index,
  onSelect,
  onKeyDown,
  buttons,
  className,
  children,
}: {
  index: number;
  onSelect: (index: number) => void;
  onKeyDown: (event: React.KeyboardEvent) => void;
  buttons: React.RefObject<(HTMLButtonElement | null)[]>;
  className?: string;
  children: React.ReactNode;
}) {
  const [rotation, setRotation] = useState(0);
  const target = turnTo(rotation, DIRECTION_ZONES[index]!.degrees);
  if (target !== rotation) setRotation(target);

  return (
    <div
      role="group"
      aria-label="Vastu compass: choose a direction"
      onKeyDown={onKeyDown}
      className={cn("relative aspect-square", className)}
    >
      <svg viewBox="0 0 600 600" fill="none" aria-hidden="true" className="fade absolute inset-0 size-full">
        <CompassScale />
        <CompassArc rotation={target} />
        {DIRECTION_ZONES.map((zone, position) => {
          const [x, y] = polar(CENTRE, labelRadius(zone.degrees), zone.degrees);
          const [smallX, smallY] = polar(CENTRE, 226, zone.degrees);
          const cardinal = zone.degrees % 90 === 0;
          return (
            <g
              key={zone.id}
              data-direction={zone.id}
              data-active={position === index}
              onClick={() => onSelect(position)}
              className="compass-direction"
            >
              <path className="compass-sector" d={sector(CENTRE, 192, 256, zone.degrees)} />
              {/* Wider than the drawn sector, for fingers. */}
              <path d={sector(CENTRE, 184, 298, zone.degrees)} fill="transparent" />
              <g
                textAnchor="middle"
                className="compass-label font-sans"
                style={{ transformOrigin: `${x}px ${y}px` }}
              >
                <g className="max-sm:hidden">
                  <text x={x} y={y + 1} fontSize={cardinal ? 25 : 19} fontWeight="600">
                    {zone.shortLabel}
                  </text>
                  <text x={x} y={y + 16} fontSize="12" className="compass-sanskrit">
                    {zone.sanskrit}
                  </text>
                </g>
                {/* Phones: letters only, larger and centred in the ring. */}
                <text x={smallX} y={smallY} dy="0.36em" fontSize={cardinal ? 34 : 28} fontWeight="600" className="sm:hidden">
                  {zone.shortLabel}
                </text>
              </g>
            </g>
          );
        })}
        <CompassNeedle rotation={target} />
        <circle cx={CENTRE} cy={CENTRE} r="192" stroke="var(--color-teal)" strokeOpacity="0.4" />
      </svg>

      <div className="absolute inset-[19.5%] overflow-hidden rounded-full bg-skeleton">{children}</div>

      {DIRECTION_ZONES.map((zone, position) => {
        const [left, top] = polar(50, labelRadius(zone.degrees) / 6 - 0.8, zone.degrees);
        return (
          <button
            key={zone.id}
            ref={(node) => {
              buttons.current[position] = node;
            }}
            type="button"
            aria-pressed={position === index}
            aria-label={`${zone.label}, ${zone.sanskrit}, ${zone.degrees} degrees`}
            onClick={() => onSelect(position)}
            style={{ left: `${left}%`, top: `${top}%` }}
            className="pointer-events-none absolute size-[11.5%] min-h-6 min-w-6 -translate-1/2 rounded-full focus-visible:outline-offset-0"
          />
        );
      })}
    </div>
  );
}
