import { polar } from "@/components/illustrations/geometry";

/** Quiet directional linework for the consultation band and footer. Colour comes from `className`. */
export function DirectionalLines({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      {[120, 200, 290].map((radius) => (
        <circle key={radius} cx="300" cy="300" r={radius} />
      ))}
      {Array.from({ length: 16 }, (_, index) => {
        const degrees = index * 22.5;
        const [x1, y1] = polar(300, index % 2 ? 200 : 120, degrees);
        const [x2, y2] = polar(300, 290, degrees);
        return <path key={degrees} d={`M${x1} ${y1}L${x2} ${y2}`} />;
      })}
      <path d="M95 95H505V505H95Z" />
      <path d="M300 10L590 300L300 590L10 300Z" />
    </svg>
  );
}
