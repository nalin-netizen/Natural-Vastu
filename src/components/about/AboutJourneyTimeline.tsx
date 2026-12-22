"use client";

import { useState } from "react";
import { ChevronDown, Compass, GraduationCap, Layers, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface JourneyMilestone {
  num: string;
  anchor: string;
  title: string;
  summary: string;
  details: string[];
  Icon: typeof Compass;
}

const MILESTONES: readonly JourneyMilestone[] = [
  {
    num: "01",
    anchor: "Since 2005",
    title: "Foundation in Astrology & Vastu",
    summary:
      "Ajay Gaurh embarked on dedicated study and practical application across traditional Indian Astrology and Vastu Shastra.",
    details: [
      "Parashari Astrology & classical chart interpretation",
      "Bhrigu Nandi Nadi (BNN) & Nakshatra Nadi systems",
      "Vedic Vastu, Advanced Vastu, Energy & Aroma Vastu",
    ],
    Icon: Compass,
  },
  {
    num: "02",
    anchor: "8+ Years Teaching",
    title: "Offline & Online Classroom Mentorship",
    summary:
      "Over eight years of structured teaching experience across in-person and online batches, including five-plus years of live online instruction.",
    details: [
      "Direct doubt resolution with real horoscope and floor-plan examples",
      "Combined Astro-Vastu perspective linking spatial orientation and charts",
      "Mentoring beginners and practising consultants across India",
    ],
    Icon: GraduationCap,
  },
  {
    num: "03",
    anchor: "Five Spatial Contexts",
    title: "Comprehensive Property Consultancy",
    summary:
      "Applied consultation methodology expanded across open land and plots, household objects and activities, residential, commercial, and industrial environments.",
    details: [
      "Pre-purchase plot evaluation, shape, cut, extension, and road alignment",
      "Apartment, independent home, office, and manufacturing plant zoning",
      "Practical non-demolition remedies suited to existing structures",
    ],
    Icon: Layers,
  },
  {
    num: "04",
    anchor: "3-Tier Curriculum",
    title: "Structured 12-Module Professional Training",
    summary:
      "Codified Natural Vastu's training pathway into Beginner (4 modules), Advance (8 modules), and Professional (12 modules) programs.",
    details: [
      "150, 300, and 600 guided instructional hours",
      "Site map reading, compass handling, 16 zones, and 45 Devtas",
      "Energy Detector (E.D.), L-Rods, and non-structural remedial systems",
    ],
    Icon: Sparkles,
  },
] as const;

/**
 * Interactive Professional Journey for Ajay Gaurh & Natural Vastu.
 * Uses only verified anchors from the client PDF and uploaded materials (zero fabricated years).
 */
export function AboutJourneyTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = MILESTONES[activeIdx] ?? MILESTONES[0];
  if (!active) return null;

  const progressPct = ((activeIdx + 1) / MILESTONES.length) * 100;

  return (
    <div>
      {/* Desktop: Interactive horizontal anchor tabs + single focused stage */}
      <div className="hidden lg:block">
        <div
          aria-hidden="true"
          className="relative h-[2px] w-full bg-[#D9DEDA]"
        >
          <div
            className="h-full bg-[#125D60] transition-[width] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div
          role="tablist"
          aria-label="Professional Journey Milestones"
          className="grid grid-cols-4 divide-x divide-[#D9DEDA] border-b border-[#D9DEDA]"
        >
          {MILESTONES.map((item, idx) => {
            const isSelected = idx === activeIdx;
            const StepIcon = item.Icon;
            return (
              <button
                key={item.num}
                type="button"
                role="tab"
                id={`journey-tab-${item.num}`}
                aria-selected={isSelected}
                aria-controls={`journey-panel-${item.num}`}
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "relative flex flex-col items-start px-6 py-6 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60]",
                  isSelected
                    ? "bg-[#F8F7F4]"
                    : "bg-white hover:bg-[#F8F7F4]/60"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -top-[5px] left-6 h-2 w-2 rounded-full border transition-colors duration-200",
                    idx <= activeIdx
                      ? "border-[#125D60] bg-[#125D60]"
                      : "border-[#D9DEDA] bg-white"
                  )}
                />
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase tabular-nums">
                    {item.num} · {item.anchor}
                  </span>
                  <StepIcon
                    className={cn(
                      "h-4 w-4 stroke-[1.5]",
                      isSelected ? "text-[#125D60]" : "text-[#626A65]"
                    )}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 text-[17px] font-semibold text-[#202422]">
                  {item.title}
                </h3>
              </button>
            );
          })}
        </div>

        <div
          key={active.num}
          id={`journey-panel-${active.num}`}
          role="tabpanel"
          aria-labelledby={`journey-tab-${active.num}`}
          className="nv-fade-swap grid grid-cols-12 items-start gap-10 border-b border-[#D9DEDA] bg-[#F8F7F4] px-8 py-9"
        >
          <div className="col-span-6">
            <p className="nv-eyebrow">{active.anchor}</p>
            <h4 className="nv-h3 mt-2 text-[#202422]">{active.title}</h4>
            <p className="nv-prose mt-3">{active.summary}</p>
          </div>
          <div className="col-span-6 border-l border-[#D9DEDA] pl-8">
            <p className="text-[12px] font-medium tracking-wider text-[#626A65] uppercase">
              Verified Scope &amp; Activities
            </p>
            <ul className="mt-4 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA]">
              {active.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-3 py-3 text-[14.5px] text-[#202422]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#125D60]"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Vertical interactive accordion */}
      <div className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] lg:hidden">
        {MILESTONES.map((item, idx) => {
          const isOpen = idx === activeIdx;
          return (
            <div key={item.num}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveIdx(idx)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-[#125D60]"
              >
                <div>
                  <span className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase tabular-nums">
                    {item.num} · {item.anchor}
                  </span>
                  <h3 className="mt-1 text-[17px] font-semibold text-[#202422]">
                    {item.title}
                  </h3>
                </div>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-[#626A65] transition-transform duration-200",
                    isOpen && "rotate-180 text-[#125D60]"
                  )}
                  aria-hidden="true"
                />
              </button>

              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <div className="border-l-2 border-[#125D60] pb-5 pl-4">
                    <p className="text-[14.5px] leading-relaxed text-[#626A65]">
                      {item.summary}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-[13.5px] text-[#202422]">
                      {item.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-[#125D60]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
