import type { DirectionalPlanData } from "@/data/directional-plans";
import type { ZoneId } from "@/lib/direction-zones";

const COMPASS_LABELS: [string, number, number][] = [
  ["N", 150, -30],
  ["E", 338, 155],
  ["S", 150, 340],
  ["W", -38, 155],
];

/** Splits a two-word room name over two lines when the room is narrow. */
function lines(label: string, width: number): string[] {
  return label.length * 7.2 > width - 12 ? label.split(" ") : [label];
}

/**
 * Simplified floor plan with north at the top.
 * `highlight` tints one or more zones; `numbered` swaps room names for key numbers;
 * `overlay` adds daylight and cross-ventilation; `open` draws a plot without inner walls;
 * `compact` names only the highlighted zones, larger, for small drawings.
 */
export function DirectionalPlan({
  plan,
  highlight = [],
  numbered = false,
  overlay = false,
  open = false,
  compact = false,
  className,
}: {
  plan: DirectionalPlanData;
  highlight?: ZoneId[];
  numbered?: boolean;
  overlay?: boolean;
  open?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const { x, y, towards } = plan.entrance;

  return (
    <svg viewBox="-56 -56 412 412" role="img" aria-label={plan.description} fill="none" className={className}>
      <rect width="300" height="300" fill="var(--plan-surface, #fff)" />
      {plan.rooms.map(({ zone, box: [left, top, width, height] }) => (
        <rect
          key={zone}
          x={left}
          y={top}
          width={width}
          height={height}
          fill={highlight.includes(zone) ? "var(--color-teal)" : zone === "centre" ? "var(--color-brass)" : "transparent"}
          fillOpacity={highlight.includes(zone) ? 0.16 : zone === "centre" ? 0.16 : 0}
          stroke={open ? "var(--color-field)" : "var(--color-ink)"}
          strokeWidth={open ? 1 : 2}
          strokeDasharray={open ? "3 5" : undefined}
          className="transition-[fill,fill-opacity] duration-300"
        />
      ))}
      <rect width="300" height="300" stroke="var(--color-ink)" strokeWidth={open ? 2.5 : 5} />
      {plan.doors.map(([left, top, width, height]) => (
        <rect key={`${left}-${top}`} x={left} y={top} width={width} height={height} fill="var(--plan-surface, #fff)" />
      ))}

      {open && (
        <>
          <path d="M-20 -14H320M-20 -44H320" stroke="var(--color-field)" />
          <path d="M-14 -29H112M188 -29H314" stroke="var(--color-field)" strokeDasharray="10 8" />
          <g stroke="var(--color-brass)" strokeWidth="1.5">
            <path d="M0 190Q90 200 110 300M0 120Q150 140 180 300M0 50Q210 80 250 300" />
          </g>
        </>
      )}

      {overlay && (
        <g strokeLinecap="round" strokeWidth="1.75">
          <g stroke="var(--color-brass-deep)">
            <path d="M334 60L250 74M334 78L250 92M334 178L246 172M334 196L246 188" />
            <circle cx="342" cy="112" r="9" />
          </g>
          <path
            d="M-24 40Q60 70 150 146T330 236M-24 66Q50 92 128 160"
            stroke="var(--color-teal)"
            strokeDasharray="6 6"
          />
        </g>
      )}

      <path
        d={towards === "west" ? `M${x} ${y}l12 -7v14z` : `M${x} ${y}l-7 -12h14z`}
        fill="var(--color-teal)"
      />

      <g textAnchor="middle" className="font-sans">
        {plan.rooms.map(({ zone, label, box: [left, top, width, height] }, index) => {
            const active = highlight.includes(zone);
            if (compact && !active) return null;
            const text = numbered ? [String(index + 1)] : compact ? label.split(/(?<=-)| /) : lines(label, width);
            return (
              <text
                key={zone}
                stroke={overlay ? "#fff" : undefined}
                strokeWidth="4"
                paintOrder="stroke"
                y={top + height / 2 + 5 - (text.length - 1) * (compact ? 10 : 8)}
                fontSize={compact ? 18 : numbered ? 16 : 13}
                fontWeight={active || numbered ? 600 : 500}
                fill={active || numbered ? "var(--color-teal)" : "var(--color-ink)"}
              >
                {text.map((part, line) => (
                  <tspan key={part} x={left + width / 2} dy={line ? (compact ? 20 : 16) : 0}>
                    {part}
                  </tspan>
                ))}
              </text>
            );
          })}
        {COMPASS_LABELS.filter(([label]) => !(open && label === "N")).map(([label, left, top]) => (
          <text key={label} x={left} y={top} fontSize="14" fontWeight="600" fill="var(--color-teal)">
            {label}
          </text>
        ))}
        {open && (
          <text x="150" y="-24" fontSize="13" fontWeight="600" fill="var(--color-muted)">
            N · Road
          </text>
        )}
      </g>
    </svg>
  );
}
