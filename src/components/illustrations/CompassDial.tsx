import { polar } from "@/components/illustrations/geometry";
import { DIRECTION_ZONES } from "@/lib/direction-zones";

const CENTRE = 300;
const TICKS = Array.from({ length: 72 }, (_, index) => index * 5);

/**
 * Eight-direction dial over the 9×9 Vastu grid. The middle is left open for a photograph.
 * Purely decorative: pages name the directions in text as well.
 */
export function CompassDial({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden="true" className={className}>
      <g stroke="var(--color-line)">
        {Array.from({ length: 10 }, (_, index) => {
          const at = 12 + index * 64;
          return <path key={at} d={`M${at} 12V588M12 ${at}H588`} />;
        })}
      </g>
      <path d="M300 12L588 300L300 588L12 300Z" stroke="var(--color-brass)" strokeOpacity="0.55" />
      <circle cx={CENTRE} cy={CENTRE} r="272" fill="var(--color-ivory)" stroke="var(--color-teal)" strokeWidth="1.5" />
      <circle cx={CENTRE} cy={CENTRE} r="192" stroke="var(--color-teal)" strokeOpacity="0.4" />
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
      {DIRECTION_ZONES.map((zone) => {
        const [x, y] = polar(CENTRE, 228, zone.degrees);
        return (
          <g key={zone.id} textAnchor="middle" className="font-sans">
            <text
              x={x}
              y={y + 1}
              className={zone.degrees % 90 === 0 ? "text-[25px] max-sm:text-[34px]" : "text-[19px] max-sm:text-[27px]"}
              fontWeight="600"
              fill={zone.degrees % 90 === 0 ? "var(--color-teal)" : "var(--color-ink)"}
            >
              {zone.shortLabel}
            </text>
            <text x={x} y={y + 16} fontSize="12" fill="var(--color-muted)" className="max-sm:hidden">
              {zone.sanskrit}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
