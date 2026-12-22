"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Layout";
import type { TestimonialRecord } from "@/types/database";

const controlClass =
  "inline-flex size-12 items-center justify-center rounded-base border border-line transition-colors hover:border-teal hover:text-teal";

/** One client-approved testimonial at a time. Renders nothing until there is one. */
export function Testimonials({ testimonials }: { testimonials: TestimonialRecord[] }) {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  if (!current) return null;

  const move = (step: number) =>
    setIndex((i) => (i + step + testimonials.length) % testimonials.length);

  return (
    <Section>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <figure key={current.id} className="fade" aria-live="polite">
          <blockquote className="type-sub max-w-[44ch] font-medium">{current.quote}</blockquote>
          <figcaption className="mt-5 text-sm text-muted">
            {[current.client_name, current.city, current.property_type].filter(Boolean).join(", ")}
          </figcaption>
        </figure>
        {testimonials.length > 1 && (
          <div className="flex gap-3">
            <button type="button" className={controlClass} aria-label="Previous testimonial" onClick={() => move(-1)}>
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" className={controlClass} aria-label="Next testimonial" onClick={() => move(1)}>
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
