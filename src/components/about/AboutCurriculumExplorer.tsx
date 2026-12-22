"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CourseTier {
  id: string;
  num: string;
  title: string;
  modulesLabel: string;
  schedule: string;
  duration: string;
  fee: string;
  complimentary: string;
  modules: Array<{ label: string; topics: string }>;
  remedies: string;
}

const COURSE_TIERS: readonly CourseTier[] = [
  {
    id: "beginner",
    num: "01",
    title: "Beginner Course",
    modulesLabel: "Modules 1 to 4",
    schedule: "2 hours/day, 3 days/week",
    duration: "150 Hours / 6 Months",
    fee: "₹40,000 / Full Course",
    complimentary:
      "1 Bag, 1 Compass, Geometry Box, 1 Set of Yantras, 1 Vastu Chakra",
    modules: [
      {
        label: "Module 1",
        topics:
          "Introduction to Vastu Shastra, Vastu Purusha & Mandala, Internal and Outer Devtas, 5 Elements, and 16 Zones.",
      },
      {
        label: "Module 2",
        topics:
          "Map Drawing, Reading Site Maps, Compass Handling, Land & Soil Examination, Plot Shape, Cuts, Extensions, Disha, and Energy Forces of Plots.",
      },
      {
        label: "Module 3",
        topics:
          "Vastu & Surroundings, Relation with Planets, Astrology, Numerology, Panchang, Construction Types, Vedha, Prahaar, and Brahma Sthaan.",
      },
      {
        label: "Module 4",
        topics:
          "Parts of the House, Right Placement of Objects, and Natural Energies in Vastu (IR, UV, Geothermal, Gravitational).",
      },
    ],
    remedies:
      "Objects, Sound Therapy, Yantra, Mantra, Color Therapy, Light Therapy, and Gems Therapy, paired with Case Studies and Practical Site Analysis.",
  },
  {
    id: "advance",
    num: "02",
    title: "Advance Course",
    modulesLabel: "Modules 1 to 8 (Beginner + Modules 5–8)",
    schedule: "2 hours/day, 3 days/week",
    duration: "300 Hours / 12 Months",
    fee: "₹80,000 / Full Course",
    complimentary:
      "1 Bag, 1 Compass, Geometry Box, 1 Set of Yantras, 1 Vastu Chakra",
    modules: [
      {
        label: "Module 5",
        topics:
          "Finding Marma Sthaan and Remedies, Concept of Panch Kosha, and full study of 45 Devtas.",
      },
      {
        label: "Module 6",
        topics:
          "Combined study of Nadi Astrology and Vastu, and practical application of Nadi Astrology in Vastu techniques.",
      },
      {
        label: "Module 7",
        topics: "Polarity of Devtas and Energy Enhancement of Devtas.",
      },
      {
        label: "Module 8",
        topics: "Concept of Ashta Siddhi and Nau Nidhi in Vastu.",
      },
    ],
    remedies:
      "Includes all foundational remedies plus Metal / Strips / Wires Therapy, Pyramids, Spirals, and Studs.",
  },
  {
    id: "professional",
    num: "03",
    title: "Professional Course",
    modulesLabel: "Modules 1 to 12 (Advance + Modules 9–12)",
    schedule: "2 hours/day, 3 days/week",
    duration: "600 Hours / 24 Months",
    fee: "₹1,50,000 / Full Course",
    complimentary: "Advance Kit + 1 Energy Detector (E.D.) + E.D. Tool Kit",
    modules: [
      {
        label: "Module 9",
        topics:
          "Specific Devtas for specific Vastu applications, and relationship of human cognition with Vastu Shastra.",
      },
      {
        label: "Module 10",
        topics:
          "Hartmann and Curry Lines, Geopathic Stress, IR & UV assessment, Aura Checking, Aura Enhancement, and Body Checking.",
      },
      {
        label: "Module 11",
        topics:
          "Use of Energy Detector (E.D.), Handling L-Rods, Land & Plot energy checking, and Chakra energy checking via E.D.",
      },
      {
        label: "Module 12",
        topics:
          "In-depth study of Pyramids, Spirals, Studs, Energy effects, and Essential Oils (Aroma Vastu).",
      },
    ],
    remedies:
      "Full remedial toolkit covering Objects, Sound, Yantra, Mantra, Color, Light, Gems, Metal Strips/Wires, Pyramids, Spirals, Studs, Energy Rods, and Essential Oils.",
  },
] as const;

/**
 * Interactive 3-Tier Vastu Curriculum Explorer extracted verbatim from the client PDF.
 */
export function AboutCurriculumExplorer() {
  const [activeId, setActiveId] = useState<string>("beginner");
  const active = COURSE_TIERS.find((t) => t.id === activeId) ?? COURSE_TIERS[0];
  if (!active) return null;

  return (
    <div className="border border-[#D9DEDA] bg-white">
      {/* Tier Selector Bar */}
      <div
        role="tablist"
        aria-label="Vastu Professional Course Tiers"
        className="grid grid-cols-1 divide-y divide-[#D9DEDA] border-b border-[#D9DEDA] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        {COURSE_TIERS.map((tier) => {
          const isSelected = tier.id === active.id;
          return (
            <button
              key={tier.id}
              type="button"
              role="tab"
              id={`tier-tab-${tier.id}`}
              aria-selected={isSelected}
              aria-controls={`tier-panel-${tier.id}`}
              onClick={() => setActiveId(tier.id)}
              className={cn(
                "flex min-h-[64px] items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-180 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60]",
                isSelected
                  ? "bg-[#173C3B] text-white"
                  : "bg-[#F8F7F4] text-[#202422] hover:bg-white"
              )}
            >
              <div>
                <span
                  className={cn(
                    "block text-[11.5px] font-semibold tracking-wider uppercase tabular-nums",
                    isSelected ? "text-[#A9D5D6]" : "text-[#125D60]"
                  )}
                >
                  {tier.num} · {tier.duration}
                </span>
                <span className="mt-0.5 block text-[17px] font-semibold">
                  {tier.title}
                </span>
              </div>
              <span
                className={cn(
                  "text-[13px] font-medium tabular-nums",
                  isSelected ? "text-white/90" : "text-[#626A65]"
                )}
              >
                {tier.modulesLabel.split(" ")[1]} Modules
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Tier Details */}
      <div
        key={active.id}
        id={`tier-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`tier-tab-${active.id}`}
        className="nv-fade-swap grid grid-cols-1 divide-y divide-[#D9DEDA] lg:grid-cols-12 lg:divide-x lg:divide-y-0"
      >
        <div className="p-6 sm:p-8 lg:col-span-5">
          <p className="nv-eyebrow">{active.modulesLabel}</p>
          <h3 className="nv-h3 mt-2 text-[#202422]">{active.title}</h3>

          <dl className="mt-6 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] text-[14px]">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#626A65]">Duration</dt>
              <dd className="font-medium text-[#202422]">{active.duration}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#626A65]">Schedule</dt>
              <dd className="font-medium text-[#202422]">{active.schedule}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#626A65]">Course Fee</dt>
              <dd className="font-semibold text-[#125D60]">{active.fee}</dd>
            </div>
          </dl>

          <div className="mt-5">
            <p className="text-[12px] font-medium tracking-wider text-[#626A65] uppercase">
              Included Study Kit
            </p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#202422]">
              {active.complimentary}
            </p>
          </div>

          <div className="mt-6">
            <Link href="/courses" className="group nv-link">
              <span>Explore learning &amp; enquire</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:col-span-7">
          <p className="text-[12px] font-medium tracking-wider text-[#626A65] uppercase">
            Curriculum Breakdown
          </p>
          <div className="mt-4 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA]">
            {active.modules.map((mod) => (
              <div key={mod.label} className="py-4">
                <p className="text-[13px] font-semibold text-[#125D60]">
                  {mod.label}
                </p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-[#202422]">
                  {mod.topics}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 border-l-2 border-[#125D60] pl-4">
            <p className="text-[12px] font-medium tracking-wider text-[#626A65] uppercase">
              Remedial &amp; Practical Focus
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-[#626A65]">
              {active.remedies}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
