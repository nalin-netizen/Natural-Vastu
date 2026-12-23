/** Text positions for the twelve houses, counted anticlockwise from the lagna at the top centre. */
const houses: [number, number][] = [
  [200, 100], [100, 48], [44, 104], [100, 204], [44, 304], [100, 360],
  [200, 304], [300, 360], [356, 304], [300, 204], [356, 104], [300, 48],
];

/** Blank birth chart in the North Indian layout, showing house numbers only. */
export function JyotishChart({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label="Blank North Indian birth chart with its twelve houses numbered from the lagna."
      fill="none"
      className={className}
    >
      <path d="M200 4L298 102L200 200L102 102Z" fill="var(--color-brass)" fillOpacity="0.2" />
      <g stroke="var(--color-teal)" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M4 4H396V396H4ZM4 4L396 396M396 4L4 396M200 4L396 200L200 396L4 200Z" />
      </g>
      <g textAnchor="middle" className="font-sans" fontSize="17" fontWeight="600" fill="var(--color-ink)">
        {houses.map(([x, y], index) => (
          <text key={index} x={x} y={y + 6}>
            {index + 1}
          </text>
        ))}
      </g>
      <text x="200" y="126" textAnchor="middle" className="font-sans" fontSize="12" fill="var(--color-muted)">
        Lagna
      </text>
    </svg>
  );
}
