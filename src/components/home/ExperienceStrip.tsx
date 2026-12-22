"use client";

import { Calendar, Compass, GraduationCap, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

interface ExperienceStripProps {
  experienceYearsLabel: string;
  journeyStartYear: number;
}

/**
 * V13.0 Credibility Strip:
 * Verified facts with thin hairline dividers and refined 1.5px Lucide icons.
 */
export function ExperienceStrip({
  experienceYearsLabel,
  journeyStartYear,
}: ExperienceStripProps) {
  const items = [
    {
      Icon: Compass,
      title: `${experienceYearsLabel} Years of Experience`,
      detail: "Dedicated study, research and practical application",
    },
    {
      Icon: Calendar,
      title: `Practising Since ${journeyStartYear}`,
      detail: "Vastu Shastra and Vedic Astrology consultancy",
    },
    {
      Icon: ShieldCheck,
      title: "Personalized Consultation",
      detail: "Non-demolition remedies tailored to your layout",
    },
    {
      Icon: GraduationCap,
      title: "Vastu Education & Guidance",
      detail: "8+ years of structured offline & online mentoring",
    },
  ] as const;

  return (
    <Reveal distance="sm">
      <div className="grid grid-cols-1 divide-y divide-[#DDDCD4] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
        {items.map((item) => {
          const Icon = item.Icon;
          return (
            <div key={item.title} className="flex items-start gap-3.5 py-6 sm:px-6 first:sm:pl-0 last:lg:pr-0">
              <Icon
                className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.5] text-[#125D60]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[16px] font-semibold text-[#202622]">
                  {item.title}
                </p>
                <p className="mt-1 text-[13.5px] leading-snug text-[#646B65]">
                  {item.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
