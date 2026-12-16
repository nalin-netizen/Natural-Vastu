"use client";

import { useEffect, useState } from "react";
import { useInViewOnce, usePrefersReducedMotion } from "@/lib/motion";

interface ExperienceStripProps {
  experienceYearsLabel: string;
  journeyStartYear: number;
}

/**
 * Displays verified Natural Vastu consultancy credentials.
 * Only animates the factual 18+ tenure count gently when entering the viewport (never calendar years like 2005).
 */
export function ExperienceStrip({
  experienceYearsLabel,
  journeyStartYear,
}: ExperienceStripProps) {
  const { ref, isVisible } = useInViewOnce<HTMLDivElement>();
  const reducedMotion = usePrefersReducedMotion();

  const numericTarget = Number.parseInt(experienceYearsLabel, 10);
  const hasPlus = experienceYearsLabel.includes("+");
  const validTarget = Number.isFinite(numericTarget) && numericTarget > 0;

  const [displayCount, setDisplayCount] = useState<number>(
    validTarget ? numericTarget : 18
  );

  useEffect(() => {
    if (!validTarget || !isVisible || reducedMotion) {
      if (validTarget) setDisplayCount(numericTarget);
      return;
    }

    const startVal = Math.max(1, numericTarget - 6);
    setDisplayCount(startVal);
    const startTime = performance.now();
    const duration = 550;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.round(startVal + (numericTarget - startVal) * eased);
      setDisplayCount(nextVal);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isVisible, numericTarget, reducedMotion, validTarget]);

  const formattedYears = validTarget
    ? `${displayCount}${hasPlus ? "+" : ""}`
    : experienceYearsLabel;

  return (
    <div
      ref={ref}
      className="grid grid-cols-2 divide-[#D9DEDA] md:grid-cols-4 md:divide-x"
    >
      <div className="border-r border-b border-[#D9DEDA] py-6 pr-4 md:border-r-0 md:border-b-0 md:pr-6">
        <p className="text-[20px] font-semibold text-[#202422] tabular-nums">
          {formattedYears} years
        </p>
        <p className="mt-1 text-[13.5px] text-[#626A65]">
          Study, research and practical experience
        </p>
      </div>
      <div className="border-b border-[#D9DEDA] py-6 pl-4 md:border-b-0 md:px-6">
        <p className="text-[20px] font-semibold text-[#202422] tabular-nums">
          Since {journeyStartYear}
        </p>
        <p className="mt-1 text-[13.5px] text-[#626A65]">
          Journey into Astrology and Vastu
        </p>
      </div>
      <div className="border-r border-[#D9DEDA] py-6 pr-4 md:border-r-0 md:px-6">
        <p className="text-[20px] font-semibold text-[#202422]">
          Residential to industrial
        </p>
        <p className="mt-1 text-[13.5px] text-[#626A65]">
          Comprehensive property consultancy
        </p>
      </div>
      <div className="py-6 pl-4 md:pl-6">
        <p className="text-[20px] font-semibold text-[#202422]">
          Non-demolition options
        </p>
        <p className="mt-1 text-[13.5px] text-[#626A65]">
          Personalized remedial recommendations
        </p>
      </div>
    </div>
  );
}
