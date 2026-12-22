"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { TestimonialRecord } from "@/types/database";

/**
 * V12 Editorial Testimonials:
 * Displays one verified quote at a time with manual navigation and genuine attribution.
 * Returns null if no verified testimonials exist.
 */
export function EditorialTestimonials({
  testimonials,
}: {
  testimonials: TestimonialRecord[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (testimonials.length === 0) return null;
  const current = testimonials[activeIdx] ?? testimonials[0];
  if (!current) return null;

  const goPrev = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="border-t border-b border-[#D9DEDA] py-10 lg:py-14">
      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-9">
          <blockquote key={current.id} className="nv-fade-swap">
            <p className="text-[22px] leading-[1.42] font-medium tracking-[-0.015em] text-[#202422] sm:text-[26px] lg:text-[30px]">
              &ldquo;{current.quote}&rdquo;
            </p>
            <footer className="mt-6 flex flex-wrap items-center gap-3 text-[14px] text-[#626A65]">
              <span className="font-semibold text-[#202422]">
                {current.client_name}
              </span>
              {current.city && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{current.city}</span>
                </>
              )}
              {current.property_type && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#125D60]">{current.property_type}</span>
                </>
              )}
            </footer>
          </blockquote>
        </div>

        {testimonials.length > 1 && (
          <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
            <span className="text-[13px] font-medium text-[#626A65] tabular-nums">
              0{activeIdx + 1} / 0{testimonials.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#D9DEDA] bg-white text-[#202422] transition-colors duration-180 hover:border-[#125D60] hover:text-[#125D60]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#D9DEDA] bg-white text-[#202422] transition-colors duration-180 hover:border-[#125D60] hover:text-[#125D60]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
