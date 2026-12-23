/** Line drawing of the kind of item, by product category. Never a stand-in for a product photograph. */
const drawings: Record<string, React.ReactNode> = {
  pyramids: (
    <>
      <path d="M160 40L270 176L160 208L50 176ZM160 40V208" />
      <path d="M160 40L270 176L160 146L50 176" strokeDasharray="4 5" strokeOpacity="0.5" />
      <path d="M124 85L160 100L196 85M87 130L160 154L233 130" strokeOpacity="0.55" />
    </>
  ),
  "vastu-strips": (
    <>
      <path d="M50 72H270V92H50ZM50 112H270V132H50ZM50 152H270V172H50Z" />
      {[72, 112, 152].map((y) => (
        <path key={y} d={`M66 ${y + 10}h14M240 ${y + 10}h14`} strokeOpacity="0.55" />
      ))}
      <path d="M50 192V204M270 192V204M50 198H270" strokeOpacity="0.5" />
    </>
  ),
  "vastu-yantra": (
    <>
      <path d="M70 30H140V20H180V30H250V100H260V140H250V210H180V220H140V210H70V140H60V100H70Z" />
      <circle cx="160" cy="120" r="74" />
      <circle cx="160" cy="120" r="62" strokeOpacity="0.55" />
      <path d="M160 58L213.7 151H106.3ZM160 182L106.3 89H213.7Z" />
      <circle cx="160" cy="120" r="3" fill="currentColor" />
    </>
  ),
};

export function ProductDrawing({ category, className }: { category?: string; className?: string }) {
  const drawing = drawings[category ?? ""];
  if (!drawing) return null;
  return (
    <svg
      viewBox="46 12 228 216"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {drawing}
    </svg>
  );
}
