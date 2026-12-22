import { Compass, ClipboardList, FileCheck2, MessageSquareText } from "lucide-react";

const steps = [
  {
    icon: MessageSquareText,
    title: "Share your requirements",
    detail: "Your property type, city, main questions and a floor plan if available.",
  },
  {
    icon: Compass,
    title: "Consultation and assessment",
    detail: "Directions, functional zones, daylight and circulation are studied on site or from the plan.",
  },
  {
    icon: ClipboardList,
    title: "Personalized recommendations",
    detail: "Practical layout, colour or non-demolition adjustments tailored to how the space is used.",
  },
  {
    icon: FileCheck2,
    title: "Follow-up guidance",
    detail: "Clarification and support as you put recommendations into practice, where included.",
  },
];

export function ProcessSteps() {
  return (
    <ol className="grid gap-y-0 lg:grid-cols-4">
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <li
            key={step.title}
            className="relative border-l border-teal/30 pb-9 pl-7 last:pb-0 lg:border-t lg:border-l-0 lg:pt-8 lg:pr-8 lg:pb-0 lg:pl-0"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 -left-[15px] inline-flex size-7 items-center justify-center border border-teal/35 bg-white text-xs font-semibold text-teal tabular-nums lg:-top-[15px] lg:left-0"
            >
              0{index + 1}
            </span>
            <div className="mb-3 inline-flex size-9 items-center justify-center border border-line bg-white text-teal">
              <Icon className="size-4 stroke-[1.75]" aria-hidden="true" />
            </div>
            <h3 className="text-lg leading-snug font-semibold">{step.title}</h3>
            <p className="type-small mt-2 max-w-[38ch] text-muted">{step.detail}</p>
          </li>
        );
      })}
    </ol>
  );
}
