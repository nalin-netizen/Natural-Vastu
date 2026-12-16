"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import {
  DIRECTION_ZONES,
  computeShortestCompassDelta,
} from "@/lib/direction-zones";
import { cn } from "@/lib/utils";

/**
 * Signature V11 Interactive Feature: "Explore Your Space"
 * Architectural 8-Direction SVG Floor-Plan & Rotating Compass Explorer.
 */
export function DirectionExplorer() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [compassAngle, setCompassAngle] = useState(
    DIRECTION_ZONES[0]?.degrees ?? 0
  );

  const selected = DIRECTION_ZONES[selectedIdx] ?? DIRECTION_ZONES[0];
  if (!selected) return null;

  const selectDirection = (idx: number) => {
    const target = DIRECTION_ZONES[idx];
    if (!target) return;
    setSelectedIdx(idx);
    setCompassAngle((prev) => computeShortestCompassDelta(prev, target.degrees));
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const count = DIRECTION_ZONES.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      selectDirection((idx + 1) % count);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      selectDirection((idx - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectDirection(0);
    } else if (e.key === "End") {
      e.preventDefault();
      selectDirection(count - 1);
    }
  };

  const cellSize = 76;
  const origin = 42;

  return (
    <div className="border border-[#D9DEDA] bg-white">
      <div className="grid grid-cols-1 divide-y divide-[#D9DEDA] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left: Architectural Floor Plan & Rotating SVG Compass */}
        <div className="flex flex-col items-center justify-between bg-[#F8F7F4] p-5 sm:p-8 lg:col-span-6 lg:p-10">
          <div className="flex w-full items-center justify-between text-[12px] font-medium tracking-wider text-[#626A65] uppercase">
            <span className="inline-flex items-center gap-1.5 text-[#125D60]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Orientation schematic
            </span>
            <span className="tabular-nums">
              {selected.shortLabel} · {selected.degrees}&deg;
            </span>
          </div>

          <div className="my-5 flex w-full max-w-[248px] items-center justify-center sm:my-6 sm:max-w-[330px]">
            <svg
              viewBox="0 0 312 312"
              className="h-auto w-full select-none"
              role="img"
              aria-label={`Architectural Vastu floor plan schematic highlighting ${selected.label} at ${selected.degrees} degrees`}
            >
              {/* Outer property plot hairline */}
              <rect
                x="14"
                y="14"
                width="284"
                height="284"
                fill="#FFFFFF"
                stroke="#D9DEDA"
                strokeWidth="1"
              />

              {/* Architectural corner registration marks */}
              <path
                d="M14 26 V14 H26 M286 14 H298 V26 M298 286 V298 H286 M26 298 H14 V286"
                fill="none"
                stroke="#125D60"
                strokeWidth="1.25"
                opacity="0.5"
              />

              {/* Cardinal orientation markers */}
              <text x="156" y="30" textAnchor="middle" fill="#626A65" fontSize="10" fontWeight="600">
                N
              </text>
              <text x="291" y="160" textAnchor="middle" fill="#626A65" fontSize="10" fontWeight="600">
                E
              </text>
              <text x="156" y="291" textAnchor="middle" fill="#626A65" fontSize="10" fontWeight="600">
                S
              </text>
              <text x="23" y="160" textAnchor="middle" fill="#626A65" fontSize="10" fontWeight="600">
                W
              </text>

              {/* 8 directional sectors */}
              {DIRECTION_ZONES.map((zone, idx) => {
                const [col, row] = zone.gridCell;
                const x = origin + col * cellSize;
                const y = origin + row * cellSize;
                const isSelected = idx === selectedIdx;

                return (
                  <g
                    key={zone.id}
                    onClick={() => selectDirection(idx)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x}
                      y={y}
                      width={cellSize}
                      height={cellSize}
                      fill={isSelected ? "rgba(18, 93, 96, 0.14)" : "#F8F7F4"}
                      stroke={isSelected ? "#125D60" : "#D9DEDA"}
                      strokeWidth={isSelected ? "1.6" : "1"}
                      style={{
                        transition:
                          "fill 220ms cubic-bezier(0.22, 1, 0.36, 1), stroke 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />
                    <text
                      x={x + cellSize / 2}
                      y={y + cellSize / 2 + 4}
                      textAnchor="middle"
                      fill={isSelected ? "#125D60" : "#626A65"}
                      fontSize="11"
                      fontWeight={isSelected ? "600" : "500"}
                      className="pointer-events-none"
                    >
                      {zone.shortLabel}
                    </text>
                  </g>
                );
              })}

              {/* Center Brahmasthan Architectural Courtyard */}
              <rect
                x={origin + cellSize}
                y={origin + cellSize}
                width={cellSize}
                height={cellSize}
                fill="#FFFFFF"
                stroke="#D9DEDA"
                strokeWidth="1"
              />
              <circle
                cx="156"
                cy="156"
                r="26"
                fill="none"
                stroke="#D9DEDA"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Rotating Architectural Compass Indicator */}
              <g
                style={{
                  transform: `rotate(${compassAngle}deg)`,
                  transformOrigin: "156px 156px",
                  transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <line
                  x1="156"
                  y1="156"
                  x2="156"
                  y2="132"
                  stroke="#125D60"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <polygon points="156,127 151.5,136 160.5,136" fill="#125D60" />
                <line
                  x1="156"
                  y1="156"
                  x2="156"
                  y2="174"
                  stroke="#9BA49F"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="156" cy="156" r="3.5" fill="#173C3B" />
              </g>
            </svg>
          </div>

          <p className="text-center text-[12.5px] text-[#626A65]">
            Select any compass sector or direction tab to inspect architectural orientation notes.
          </p>
        </div>

        {/* Right: 8 Direction Selectors (Chips on mobile, Grid on tablet/desktop) + Educational Panel */}
        <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-10">
          <div>
            <p className="nv-eyebrow">Eight Vastu Zones</p>

            {/* Mobile compact direction chips */}
            <div
              role="tablist"
              aria-label="Eight Vastu compass directions"
              className="mt-4 flex flex-wrap gap-2 sm:hidden"
            >
              {DIRECTION_ZONES.map((zone, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="tab"
                    id={`dir-chip-${zone.id}`}
                    aria-selected={isSelected}
                    aria-controls={`dir-panel-${zone.id}`}
                    onClick={() => selectDirection(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={cn(
                      "inline-flex min-h-[40px] items-center justify-center rounded-[3px] border px-3.5 text-[13px] font-semibold tabular-nums transition-colors duration-180 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
                      isSelected
                        ? "border-[#125D60] bg-[#125D60] text-white"
                        : "border-[#D9DEDA] bg-white text-[#202422] hover:border-[#125D60]"
                    )}
                  >
                    {zone.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Tablet & Desktop 4x2 direction buttons */}
            <div
              role="tablist"
              aria-label="Eight Vastu compass directions"
              className="mt-4 hidden grid-cols-4 gap-2 sm:grid"
            >
              {DIRECTION_ZONES.map((zone, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="tab"
                    id={`dir-tab-${zone.id}`}
                    aria-selected={isSelected}
                    aria-controls={`dir-panel-${zone.id}`}
                    onClick={() => selectDirection(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={cn(
                      "flex min-h-[44px] items-center justify-between rounded-[3px] border px-3 py-2 text-left text-[13.5px] font-medium transition-colors duration-180 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
                      isSelected
                        ? "border-[#125D60] bg-[#125D60] text-white"
                        : "border-[#D9DEDA] bg-white text-[#202422] hover:border-[#125D60] hover:text-[#125D60]"
                    )}
                  >
                    <span className="truncate">{zone.label}</span>
                    <span
                      className={cn(
                        "ml-1.5 text-[11px] tabular-nums",
                        isSelected ? "text-white/80" : "text-[#626A65]"
                      )}
                    >
                      {zone.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              key={selected.id}
              id={`dir-panel-${selected.id}`}
              role="tabpanel"
              aria-labelledby={`dir-tab-${selected.id}`}
              className="nv-fade-swap mt-7 border-t border-[#D9DEDA] pt-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="nv-h3 text-[#202422]">{selected.label}</h3>
                <span className="text-[12.5px] font-medium text-[#125D60] tabular-nums">
                  {selected.degrees}&deg; azimuth
                </span>
              </div>

              <p className="mt-2 text-[14.5px] font-medium text-[#125D60]">
                {selected.traditionalFocus}
              </p>

              <p className="mt-3 text-[15px] leading-relaxed text-[#626A65]">
                {selected.spatialGuidance}
              </p>

              <p className="mt-3 border-l-2 border-[#125D60] pl-3.5 text-[13.5px] text-[#202422]">
                {selected.architecturalNote}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D9DEDA] pt-5">
            <p className="text-[13px] text-[#626A65]">
              Recommendations depend on complete plan measurement.
            </p>
            <Link
              href={`/book-consultation?direction=${encodeURIComponent(selected.label)}`}
              className="group nv-link"
            >
              <span>Assess your floor plan</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
