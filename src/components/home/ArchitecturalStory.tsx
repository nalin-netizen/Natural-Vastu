"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface StoryStage {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  showDatumGrid?: boolean;
}

const STORY_STAGES: readonly StoryStage[] = [
  {
    num: "01",
    title: "Understanding the Space",
    subtitle: "Observation · Light & Proportion",
    description:
      "Every evaluation begins with how a building actually breathes: natural daylight paths, room proportions, entrance thresholds, and how people move through the space daily.",
    imageUrl: "/images/about-interior.jpg",
    imageAlt: "Sunlit contemporary living space with timber beams and open courtyard view",
  },
  {
    num: "02",
    title: "Assessing the Directions",
    subtitle: "Measurement · Eight-Zone Mapping",
    description:
      "True cardinal orientation is verified with precision measurement, mapping functional zones across all eight compass sectors and the central Brahmasthan.",
    imageUrl: "/images/service-vastu-visit.jpg",
    imageAlt: "Architectural floor plan with brushed brass directional compass",
    showDatumGrid: true,
  },
  {
    num: "03",
    title: "Personalized Guidance",
    subtitle: "Application · Non-Demolition Remedies",
    description:
      "Recommendations are prioritized around practical reality: functional layout refinements, directional colour palettes, and non-structural corrective tools suited to existing premises.",
    imageUrl: "/images/service-dosh-nivaran.jpg",
    imageAlt: "Natural timber joinery meeting honed limestone and inset brass threshold detail",
  },
] as const;

/**
 * V12 Section 14 — Scroll-Driven Architectural Storytelling:
 * - Desktop: Sticky visual region paired with three progressive editorial stages (no scroll-hijacking)
 * - Mobile: Normal vertical editorial flow with distinct image & stage blocks
 */
export function ArchitecturalStory() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      return;
    }

    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    if (!mqDesktop.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute("data-stage-index");
            const idx = idxAttr ? Number.parseInt(idxAttr, 10) : NaN;
            if (Number.isFinite(idx)) {
              setActiveIdx(idx);
            }
          }
        }
      },
      {
        rootMargin: "-36% 0px -46% 0px",
        threshold: 0.05,
      }
    );

    stageRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeStage = STORY_STAGES[activeIdx] ?? STORY_STAGES[0];
  if (!activeStage) return null;

  return (
    <div>
      {/* Desktop: Sticky Visual Stage + Scrollable Narrative Steps */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] lg:col-span-5">
          {STORY_STAGES.map((stage, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={stage.num}
                ref={(el) => {
                  stageRefs.current[idx] = el;
                }}
                data-stage-index={idx}
                className={cn(
                  "relative py-12 transition-colors duration-300",
                  isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-12 bottom-12 left-0 w-[2px] origin-top bg-[#125D60] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive ? "scale-y-100" : "scale-y-0"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="block w-full pl-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
                >
                  <div className="flex items-center gap-3 text-[12px] font-medium tracking-widest uppercase">
                    <span className="font-semibold text-[#125D60] tabular-nums">
                      {stage.num}
                    </span>
                    <span className="text-[#626A65]">{stage.subtitle}</span>
                  </div>
                  <h3 className="nv-h3 mt-2.5 text-[#202422]">{stage.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#626A65]">
                    {stage.description}
                  </p>
                </button>
              </div>
            );
          })}

          <div className="py-7 pl-5">
            <Link href="/book-consultation" className="group nv-link">
              <span>Begin with a consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Sticky Visual Viewport */}
        <div className="lg:sticky lg:top-24 lg:col-span-7">
          <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2]">
            {STORY_STAGES.map((stage, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <div
                  key={stage.num}
                  aria-hidden={!isCurrent}
                  style={{
                    transition:
                      "opacity 560ms cubic-bezier(0.22, 1, 0.36, 1), transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={cn(
                    "absolute inset-0",
                    isCurrent
                      ? "z-10 scale-100 opacity-100"
                      : "pointer-events-none z-0 scale-[1.03] opacity-0"
                  )}
                >
                  <Image
                    src={stage.imageUrl}
                    alt={stage.imageAlt}
                    fill
                    loading="eager"
                    className="object-cover"
                    sizes="55vw"
                  />
                </div>
              );
            })}

            {/* Subtle architectural compass/grid datum overlay on Stage 02 */}
            <svg
              viewBox="0 0 640 440"
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 z-20 h-full w-full transition-opacity duration-500",
                activeStage.showDatumGrid ? "opacity-90" : "opacity-0"
              )}
            >
              <line x1="213" y1="24" x2="213" y2="416" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
              <line x1="427" y1="24" x2="427" y2="416" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
              <line x1="24" y1="147" x2="616" y2="147" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
              <line x1="24" y1="293" x2="616" y2="293" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
              <circle cx="320" cy="220" r="64" fill="none" stroke="#FFFFFF" strokeWidth="1.25" opacity="0.7" />
              <circle cx="320" cy="220" r="4" fill="#FFFFFF" opacity="0.9" />
            </svg>

            {/* Bottom Stage Readout Bar */}
            <div className="absolute right-0 bottom-0 left-0 z-30 flex items-center justify-between gap-4 border-t border-white/20 bg-[#171B19]/78 px-5 py-3.5 text-white backdrop-blur-[4px]">
              <div className="flex items-center gap-3 text-[13px]">
                <span className="font-semibold text-[#7AD3D6] tabular-nums">
                  Stage {activeStage.num}
                </span>
                <span className="text-white/50" aria-hidden="true">
                  /
                </span>
                <span className="font-medium">{activeStage.title}</span>
              </div>

              <div className="flex items-center gap-1.5">
                {STORY_STAGES.map((stage, idx) => (
                  <button
                    key={stage.num}
                    type="button"
                    aria-label={`View stage ${stage.num}: ${stage.title}`}
                    onClick={() => setActiveIdx(idx)}
                    className={cn(
                      "h-1.5 transition-all duration-300",
                      idx === activeIdx ? "w-7 bg-white" : "w-3 bg-white/40 hover:bg-white/70"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Normal Vertical Flow */}
      <div className="space-y-10 lg:hidden">
        {STORY_STAGES.map((stage) => (
          <article key={stage.num} className="border-t border-[#D9DEDA] pt-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2]">
              <Image
                src={stage.imageUrl}
                alt={stage.imageAlt}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="mt-4 flex items-center gap-3 text-[12px] font-medium tracking-wider uppercase">
              <span className="font-semibold text-[#125D60] tabular-nums">
                {stage.num}
              </span>
              <span className="text-[#626A65]">{stage.subtitle}</span>
            </div>
            <h3 className="nv-h3 mt-2 text-[#202422]">{stage.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#626A65]">
              {stage.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
