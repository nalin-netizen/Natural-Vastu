"use client";

import { Reveal } from "@/components/motion/Reveal";

interface ExperienceStripProps {
  experienceYearsLabel: string;
  journeyStartYear: number;
}

/**
 * Verified Natural Vastu credentials strip.
 * Uses a restrained once-only reveal without animated statistics counters.
 */
export function ExperienceStrip({
  experienceYearsLabel,
  journeyStartYear,
}: ExperienceStripProps) {
  return (
    <Reveal distance="sm">
      <div className="grid grid-cols-2 divide-[#D9DEDA] md:grid-cols-4 md:divide-x">
        <div className="border-r border-b border-[#D9DEDA] py-7 pr-4 md:border-r-0 md:border-b-0 md:pr-6">
          <p className="text-[20px] font-semibold text-[#202422] tabular-nums">
            {experienceYearsLabel} years
          </p>
          <p className="mt-1 text-[13.5px] text-[#626A65]">
            Study, research and practical experience
          </p>
        </div>
        <div className="border-b border-[#D9DEDA] py-7 pl-4 md:border-b-0 md:px-6">
          <p className="text-[20px] font-semibold text-[#202422] tabular-nums">
            Since {journeyStartYear}
          </p>
          <p className="mt-1 text-[13.5px] text-[#626A65]">
            Journey into Astrology and Vastu
          </p>
        </div>
        <div className="border-r border-[#D9DEDA] py-7 pr-4 md:border-r-0 md:px-6">
          <p className="text-[20px] font-semibold text-[#202422]">
            Residential to industrial
          </p>
          <p className="mt-1 text-[13.5px] text-[#626A65]">
            Comprehensive property consultancy
          </p>
        </div>
        <div className="py-7 pl-4 md:pl-6">
          <p className="text-[20px] font-semibold text-[#202422]">
            Non-demolition options
          </p>
          <p className="mt-1 text-[13.5px] text-[#626A65]">
            Personalized remedial recommendations
          </p>
        </div>
      </div>
    </Reveal>
  );
}
