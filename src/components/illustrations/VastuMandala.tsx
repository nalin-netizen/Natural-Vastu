const CELL = 40;
const SIDE = CELL * 9;
const EDGE = 44;

/** Ashta Dikpala by position around the square, north at the top. */
const guardians: { name: string; direction: string; x: number; y: number }[] = [
  { name: "Vayu", direction: "NW", x: 1, y: 1 },
  { name: "Kubera", direction: "N", x: 4.5, y: 1 },
  { name: "Ishana", direction: "NE", x: 8, y: 1 },
  { name: "Varuna", direction: "W", x: 1, y: 4.5 },
  { name: "Indra", direction: "E", x: 8, y: 4.5 },
  { name: "Nirriti", direction: "SW", x: 1, y: 8 },
  { name: "Yama", direction: "S", x: 4.5, y: 8 },
  { name: "Agni", direction: "SE", x: 8, y: 8 },
];

/**
 * Vastu Purusha Mandala in its 81-pada form: the nine-square Brahmasthan at the centre and the
 * guardian of each direction around it. Simplified for teaching; the 45 devtas are not all named.
 */
export function VastuMandala({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  const line = onDark ? "rgb(255 255 255 / 0.28)" : "var(--color-field)";
  const strong = onDark ? "#fff" : "var(--color-teal)";
  const soft = onDark ? "var(--color-on-teal)" : "var(--color-muted)";
  const size = SIDE + EDGE * 2;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="Vastu Purusha Mandala: a square of 81 parts with north at the top, the Brahmasthan at the centre, and the traditional guardians of the eight directions around it."
      fill="none"
      className={className}
    >
      <g transform={`translate(${EDGE} ${EDGE})`}>
        <rect x={CELL * 3} y={CELL * 3} width={CELL * 3} height={CELL * 3} fill="var(--color-brass)" fillOpacity="0.24" />
        <g stroke={line} strokeOpacity={onDark ? 1 : 0.5}>
          {Array.from({ length: 8 }, (_, index) => (
            <path key={index} d={`M${(index + 1) * CELL} 0V${SIDE}M0 ${(index + 1) * CELL}H${SIDE}`} />
          ))}
        </g>
        <path d={`M0 0L${CELL * 3} ${CELL * 3}M${CELL * 6} ${CELL * 6}L${SIDE} ${SIDE}M${SIDE} 0L${CELL * 6} ${CELL * 3}M${CELL * 3} ${CELL * 6}L0 ${SIDE}`} stroke="var(--color-brass)" strokeDasharray="3 5" />
        <rect width={SIDE} height={SIDE} stroke={strong} strokeWidth="2" />
        <rect x={CELL * 3} y={CELL * 3} width={CELL * 3} height={CELL * 3} stroke={strong} strokeWidth="1.5" />
        <g textAnchor="middle" className="font-sans" fontWeight="600">
          <text x={SIDE / 2} y={SIDE / 2 - 1} fontSize="16" fill={strong}>
            Brahma
          </text>
          <text x={SIDE / 2} y={SIDE / 2 + 17} fontSize="12" fontWeight="400" fill={soft}>
            Brahmasthan
          </text>
          {guardians.map((item) => (
            <g key={item.name}>
              <rect
                x={item.x * CELL - 31}
                y={item.y * CELL - 15}
                width="62"
                height="30"
                fill={onDark ? "var(--color-teal-deep)" : "var(--mandala-surface, #fff)"}
              />
              <text x={item.x * CELL} y={item.y * CELL + 5} fontSize="14" fill={onDark ? "#fff" : "var(--color-ink)"}>
                {item.name}
              </text>
            </g>
          ))}
        </g>
      </g>
      <g textAnchor="middle" className="font-sans" fontSize="15" fontWeight="600" fill={strong}>
        <text x={size / 2} y="28">N</text>
        <text x={size - 20} y={size / 2 + 5}>E</text>
        <text x={size / 2} y={size - 16}>S</text>
        <text x="20" y={size / 2 + 5}>W</text>
      </g>
    </svg>
  );
}
