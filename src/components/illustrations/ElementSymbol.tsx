export type ElementName = "Prithvi" | "Jal" | "Agni" | "Vayu" | "Akash";

/** Traditional tattva shapes: square, crescent, triangle, circle and bindu. */
const shapes: Record<ElementName, React.ReactNode> = {
  Prithvi: <path d="M9 9h30v30H9zM9 24h30M24 9v30" />,
  Jal: <path d="M8 18a16 16 0 0 0 32 0a20 20 0 0 1-32 0zM12 41q4-4 8 0t8 0t8 0" />,
  Agni: <path d="M24 7l17 32H7zM24 21l8 15H16z" />,
  Vayu: (
    <>
      <circle cx="24" cy="24" r="16" />
      <path d="M12 24q6-7 12 0t12 0" />
    </>
  ),
  Akash: (
    <>
      <circle cx="24" cy="24" r="16" strokeDasharray="2.5 4" />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" />
    </>
  ),
};

export function ElementSymbol({ name, className }: { name: ElementName; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      {shapes[name]}
    </svg>
  );
}
