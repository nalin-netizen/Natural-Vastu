const DIRECTIONS = [0, 45, 90, 135, 180, 225, 270, 315];

/** Thin ring with eight direction marks, north the longest, and one arc that travels around it. */
export function DirectionalCompass({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={className}>
      <circle cx="120" cy="120" r="108" stroke="var(--color-line)" />
      {DIRECTIONS.map((angle) => (
        <path
          key={angle}
          d={angle === 0 ? "M120 4v18" : angle % 90 === 0 ? "M120 7v10" : "M120 9v6"}
          transform={`rotate(${angle} 120 120)`}
          stroke={angle === 0 ? "var(--color-teal)" : "var(--color-field)"}
          strokeWidth={angle === 0 ? 2 : 1.25}
        />
      ))}
      <circle
        className="compass-arc"
        cx="120"
        cy="120"
        r="108"
        pathLength="360"
        strokeDasharray="56 304"
        stroke="var(--color-teal)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
