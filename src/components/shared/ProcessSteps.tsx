import { ProcessDrawing } from "@/components/illustrations/ProcessDrawing";

const steps = [
  {
    title: "Understanding your requirements",
    detail: "Your property, city and questions, with a floor plan if you have one.",
  },
  {
    title: "Reviewing the space and directions",
    detail: "North is established, then rooms, entrances and use are read against the plan.",
  },
  {
    title: "Preparing personalized recommendations",
    detail: "Practical changes in order of priority, non-structural wherever possible.",
  },
  {
    title: "Providing implementation guidance",
    detail: "Clarification as you put the recommendations into practice.",
  },
];

/** One plan drawn further at each stage, so the four steps read as a single progression. */
export function ProcessSteps() {
  return (
    <ol className="grid gap-y-8 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="max-sm:grid max-sm:grid-cols-[6.5rem_1fr] max-sm:gap-5">
          <ProcessDrawing stage={index + 1} className="w-full sm:w-32 lg:w-40" />
          <div className="sm:mt-4">
            <p className="text-sm font-semibold text-brass-deep tabular-nums">{index + 1}</p>
            <h3 className="type-item mt-1 max-w-[20ch]">{step.title}</h3>
            <p className="type-small mt-2 max-w-[36ch] text-muted">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
