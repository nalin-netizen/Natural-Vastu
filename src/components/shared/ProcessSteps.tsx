const steps = [
  {
    title: "Share your requirements",
    detail: "Your property type, city, main questions and a floor plan if available.",
  },
  {
    title: "Consultation and assessment",
    detail: "Directions, functional zones, daylight and circulation are studied on site or from the plan.",
  },
  {
    title: "Tailored recommendations",
    detail: "Practical layout, colour or non-demolition adjustments suited to how the space is used.",
  },
  {
    title: "Follow-up guidance",
    detail: "Clarification and support as you put recommendations into practice, where included.",
  },
];

/** Four-step timeline: vertical on phones, horizontal from 768px. */
export function ProcessSteps() {
  return (
    <ol className="grid md:grid-cols-2 md:gap-y-10 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="relative border-l border-field/60 pb-8 pl-6 last:pb-0 md:border-t md:border-l-0 md:pt-7 md:pr-6 md:pb-0 md:pl-0"
        >
          <span
            aria-hidden="true"
            className="absolute top-1.5 -left-[5px] size-[9px] rounded-full bg-teal md:-top-[5px] md:left-0"
          />
          <p className="text-sm font-semibold text-teal tabular-nums">0{index + 1}</p>
          <h3 className="type-item mt-1">{step.title}</h3>
          <p className="type-small mt-2 max-w-[36ch] text-muted">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}
