/** The same small plan at each stage of a consultation: outline, orientation, reading, guidance. */
export function ProcessDrawing({ stage, className }: { stage: number; className?: string }) {
  return (
    <svg viewBox="26 16 108 88" fill="none" strokeLinejoin="round" aria-hidden="true" className={className}>
      {stage >= 3 && (
        <g fill="var(--color-brass)" fillOpacity="0.3">
          <path d="M100 18H132V46H100Z" />
          <path d="M28 70H68V102H28Z" />
        </g>
      )}
      <path
        d="M28 18H132V102H28Z"
        stroke="var(--color-ink)"
        strokeWidth="2"
        strokeDasharray={stage === 1 ? "5 5" : undefined}
      />
      {stage === 1 && <path d="M46 42H100M46 58H114M46 74H86" stroke="var(--color-field)" strokeWidth="1.5" />}
      {stage >= 2 && <path d="M68 18V102M100 18V102M28 46H132M28 70H132" stroke="var(--color-field)" />}
      {stage === 2 && (
        <g stroke="var(--color-teal)" strokeWidth="1.5">
          <circle cx="84" cy="58" r="30" fill="var(--process-surface, #fff)" />
          <path d="M84 36L90 58H78Z" fill="var(--color-teal)" />
          <path d="M84 80L78 58H90Z" />
        </g>
      )}
      {stage === 4 && (
        <g stroke="var(--color-teal)" strokeWidth="2" strokeLinecap="round">
          <path d="M108 32l6 6l11 -12M40 86l6 6l11 -12" />
          <path d="M100 58H72M80 51L72 58L80 65" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}
