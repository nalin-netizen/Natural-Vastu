"use client";

import { useState } from "react";
import Image from "next/image";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

const CARDINALS = [
  { label: "N", angle: 0, note: "North · Jal / Clarity" },
  { label: "NE", angle: 45, note: "North-East · Morning Light" },
  { label: "E", angle: 90, note: "East · Sunrise & Welcome" },
  { label: "SE", angle: 135, note: "South-East · Agni / Thermal" },
  { label: "S", angle: 180, note: "South · Thermal Mass" },
  { label: "SW", angle: 225, note: "South-West · Prithvi / Grounding" },
  { label: "W", angle: 270, note: "West · Evening Transition" },
  { label: "NW", angle: 315, note: "North-West · Vayu / Flow" },
] as const;

/**
 * V13.0 Hero Vastu Composition:
 * Combines a human-authored architectural compass + Vastu Purusha 3x3 mandala diagram
 * with an inset authentic floor-plan & brass compass studio reference.
 * Communicates Vastu Shastra consultancy within seconds—never real estate.
 */
export function VastuHeroComposition() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CARDINALS[activeIdx] ?? CARDINALS[0];

  return (
    <div className="relative border border-[#DDDCD4] bg-white p-5 sm:p-7">
      {/* Top architectural bar */}
      <div className="flex items-center justify-between border-b border-[#DDDCD4] pb-3.5 text-[12px] font-medium tracking-[0.08em] text-[#646B65] uppercase">
        <span className="inline-flex items-center gap-1.5 text-[#125D60]">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          Vastu Mandala &amp; Compass
        </span>
        <span className="tabular-nums text-[#202622]">{current.note}</span>
      </div>

      {/* Main Split Visual: Geometric Compass Diagram + Floor Plan Reference */}
      <div className="mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
        <div className="flex items-center justify-center sm:col-span-7">
          <svg
            viewBox="0 0 320 320"
            className="h-auto w-full max-w-[300px] select-none"
            role="img"
            aria-label={`Vastu Shastra compass and nine-zone floor plan diagram oriented to ${current.note}`}
          >
            {/* Outer architectural datum border + brass corner marks */}
            <rect
              x="16"
              y="16"
              width="288"
              height="288"
              fill="#F8F6F0"
              stroke="#DDDCD4"
              strokeWidth="1"
            />
            <path
              d="M16 30 V16 H30 M290 16 H304 V30 M304 290 V304 H290 M30 304 H16 V290"
              fill="none"
              stroke="#A68A55"
              strokeWidth="1.4"
            />

            {/* 3x3 Vastu Purusha grid lines */}
            <line x1="112" y1="40" x2="112" y2="280" stroke="#DDDCD4" strokeWidth="1" />
            <line x1="208" y1="40" x2="208" y2="280" stroke="#DDDCD4" strokeWidth="1" />
            <line x1="40" y1="112" x2="280" y2="112" stroke="#DDDCD4" strokeWidth="1" />
            <line x1="40" y1="208" x2="280" y2="208" stroke="#DDDCD4" strokeWidth="1" />

            {/* Outer compass ring */}
            <circle
              cx="160"
              cy="160"
              r="108"
              fill="none"
              stroke="#DDDCD4"
              strokeWidth="1"
            />
            <circle
              cx="160"
              cy="160"
              r="82"
              fill="none"
              stroke="#A68A55"
              strokeWidth="0.9"
              strokeDasharray="3 4"
            />

            {/* Central Brahmasthan */}
            <rect
              x="128"
              y="128"
              width="64"
              height="64"
              fill="#FFFFFF"
              stroke="#125D60"
              strokeWidth="1"
              opacity="0.9"
            />
            <circle cx="160" cy="160" r="24" fill="none" stroke="#DDDCD4" strokeWidth="1" />

            {/* Interactive 8-Direction Ticks */}
            {CARDINALS.map((dir, idx) => {
              const rad = ((dir.angle - 90) * Math.PI) / 180;
              const xText = 160 + Math.cos(rad) * 124;
              const yText = 160 + Math.sin(rad) * 124 + 4;
              const xDot = 160 + Math.cos(rad) * 108;
              const yDot = 160 + Math.sin(rad) * 108;
              const isSelected = idx === activeIdx;

              return (
                <g
                  key={dir.label}
                  onClick={() => setActiveIdx(idx)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={xDot}
                    cy={yDot}
                    r={isSelected ? 5 : 3}
                    fill={isSelected ? "#125D60" : "#A68A55"}
                    className="transition-all duration-200"
                  />
                  <text
                    x={xText}
                    y={yText}
                    textAnchor="middle"
                    fill={isSelected ? "#125D60" : "#646B65"}
                    fontSize="10.5"
                    fontWeight={isSelected ? "700" : "500"}
                  >
                    {dir.label}
                  </text>
                </g>
              );
            })}

            {/* Rotating Brass & Teal Compass Needle */}
            <g
              style={{
                transform: `rotate(${current.angle}deg)`,
                transformOrigin: "160px 160px",
                transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <line
                x1="160"
                y1="160"
                x2="160"
                y2="92"
                stroke="#125D60"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <polygon points="160,84 154,97 166,97" fill="#125D60" />
              <line
                x1="160"
                y1="160"
                x2="160"
                y2="206"
                stroke="#A68A55"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="160" cy="160" r="4.5" fill="#173C3B" />
            </g>
          </svg>
        </div>

        {/* Right Side: Genuine Floor Plan Assessment Photograph + Direction Selector */}
        <div className="space-y-4 sm:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DDDCD4] bg-[#E9E2D5]">
            <Image
              src="/images/service-vastu-visit.jpg"
              alt="Architectural floor plan diagram with brushed brass directional compass and scale ruler"
              fill
              priority
              fetchPriority="high"
              className="nv-hero-reveal object-cover"
              sizes="(max-width: 1024px) 100vw, 24vw"
            />
          </div>

          <div className="border-t border-[#DDDCD4] pt-3">
            <p className="text-[11.5px] font-semibold tracking-wider text-[#646B65] uppercase">
              Inspect Orientation
            </p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {CARDINALS.map((dir, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={dir.label}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isSelected}
                    className={cn(
                      "h-9 rounded-[2px] border text-[12px] font-semibold tabular-nums transition-colors duration-160 focus-visible:outline-2 focus-visible:outline-[#125D60]",
                      isSelected
                        ? "border-[#125D60] bg-[#125D60] text-white"
                        : "border-[#DDDCD4] bg-[#F8F6F0] text-[#202622] hover:border-[#125D60]"
                    )}
                  >
                    {dir.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Caption */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDDCD4] pt-3.5 text-[12.5px] text-[#646B65]">
        <span>Traditional 8-Zone Assessment · Panch Tatva Calibration</span>
        <span className="font-medium text-[#125D60]">Non-Demolition Guidance</span>
      </div>
    </div>
  );
}
