"use client";

import { useState } from "react";
import { Compass } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type CardinalKey = "north" | "east" | "south" | "west";

interface DirectionNote {
  key: CardinalKey;
  label: string;
  heading: string;
  considerations: string;
  materialsNote: string;
}

const directionOrder: CardinalKey[] = ["north", "east", "south", "west"];

const directionsMap: Record<CardinalKey, DirectionNote> = {
  north: {
    key: "north",
    label: "North",
    heading: "Northern Orientation",
    considerations:
      "Traditionally reviewed for open, unobstructed transitions, reception zones, and study or planning rooms with calm daylight.",
    materialsNote:
      "Light neutral finishes, uncluttered pathways, and balanced blues or off-whites are commonly evaluated.",
  },
  east: {
    key: "east",
    label: "East",
    heading: "Eastern Orientation",
    considerations:
      "Associated in Vastu tradition with morning sunlight and ventilation, often assessed for main entrances, living areas, and morning spaces.",
    materialsNote:
      "Natural timber tones, breathable glazing, and warm daylight-friendly wall finishes.",
  },
  south: {
    key: "south",
    label: "South",
    heading: "Southern Orientation",
    considerations:
      "Evaluated for proportion balance, wall solidity, and purposeful placement of rest rooms, leadership cabins, or heavy storage.",
    materialsNote:
      "Grounded earth palettes, natural stone surfaces, and controlled afternoon shading.",
  },
  west: {
    key: "west",
    label: "West",
    heading: "Western Orientation",
    considerations:
      "Assessed for dining, meeting rooms, storage zones, and heat-moderating layout planning under late-day sun.",
    materialsNote:
      "Balanced muted neutrals and directional restraint aligned with room purpose.",
  },
};

export function DirectionExplorer() {
  const [selected, setSelected] = useState<CardinalKey>("north");
  const current = directionsMap[selected];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const nextKey = directionOrder[(idx + 1) % directionOrder.length];
      if (nextKey) setSelected(nextKey);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prevKey =
        directionOrder[(idx - 1 + directionOrder.length) % directionOrder.length];
      if (prevKey) setSelected(prevKey);
    }
  };

  return (
    <div className="grid grid-cols-1 border border-[#D9DEDA] bg-white lg:grid-cols-12">
      {/* Left Interactive Architectural Compass & Floor Grid */}
      <div className="border-b border-[#D9DEDA] bg-[#F7F6F2] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between border-b border-[#D9DEDA] pb-4">
          <span className="inline-flex items-center gap-2 text-[12px] font-medium tracking-wider text-[#125D60] uppercase">
            <Compass className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            <span>Orientation Explorer</span>
          </span>
          <span className="text-[12px] text-[#626A65]">Select direction</span>
        </div>

        {/* Clean Interactive Architectural Plan Quadrant */}
        <div className="mt-6 grid grid-cols-3 grid-rows-3 items-center gap-2">
          <div />
          <button
            type="button"
            role="tab"
            aria-selected={selected === "north"}
            onClick={() => setSelected("north")}
            onKeyDown={(e) => handleKeyDown(e, 0)}
            className={cn(
              "flex h-11 items-center justify-center rounded-[4px] border text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
              selected === "north"
                ? "border-[#125D60] bg-[#125D60] text-white"
                : "border-[#D9DEDA] bg-white text-[#1D211F] hover:border-[#125D60]"
            )}
          >
            North
          </button>
          <div />

          <button
            type="button"
            role="tab"
            aria-selected={selected === "west"}
            onClick={() => setSelected("west")}
            onKeyDown={(e) => handleKeyDown(e, 3)}
            className={cn(
              "flex h-11 items-center justify-center rounded-[4px] border text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
              selected === "west"
                ? "border-[#125D60] bg-[#125D60] text-white"
                : "border-[#D9DEDA] bg-white text-[#1D211F] hover:border-[#125D60]"
            )}
          >
            West
          </button>

          {/* Architectural Grid Center SVG */}
          <div className="flex aspect-square items-center justify-center border border-[#D9DEDA] bg-white p-3">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full"
              aria-hidden="true"
            >
              {/* Simplified 3x3 Vastu Mandala Floor Plan Grid */}
              <rect
                x="6"
                y="6"
                width="88"
                height="88"
                fill="none"
                stroke="#1D211F"
                strokeWidth="1.5"
              />
              <line x1="35" y1="6" x2="35" y2="94" stroke="#D9DEDA" strokeWidth="1" />
              <line x1="65" y1="6" x2="65" y2="94" stroke="#D9DEDA" strokeWidth="1" />
              <line x1="6" y1="35" x2="94" y2="35" stroke="#D9DEDA" strokeWidth="1" />
              <line x1="6" y1="65" x2="94" y2="65" stroke="#D9DEDA" strokeWidth="1" />

              {/* Active Directional Quadrant Highlight */}
              {selected === "north" && (
                <rect x="35" y="6" width="30" height="29" fill="#125D60" fillOpacity="0.18" stroke="#125D60" strokeWidth="1.5" />
              )}
              {selected === "east" && (
                <rect x="65" y="35" width="29" height="30" fill="#125D60" fillOpacity="0.18" stroke="#125D60" strokeWidth="1.5" />
              )}
              {selected === "south" && (
                <rect x="35" y="65" width="30" height="29" fill="#125D60" fillOpacity="0.18" stroke="#125D60" strokeWidth="1.5" />
              )}
              {selected === "west" && (
                <rect x="6" y="35" width="29" height="30" fill="#125D60" fillOpacity="0.18" stroke="#125D60" strokeWidth="1.5" />
              )}

              <circle cx="50" cy="50" r="3.5" fill="#125D60" />
            </svg>
          </div>

          <button
            type="button"
            role="tab"
            aria-selected={selected === "east"}
            onClick={() => setSelected("east")}
            onKeyDown={(e) => handleKeyDown(e, 1)}
            className={cn(
              "flex h-11 items-center justify-center rounded-[4px] border text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
              selected === "east"
                ? "border-[#125D60] bg-[#125D60] text-white"
                : "border-[#D9DEDA] bg-white text-[#1D211F] hover:border-[#125D60]"
            )}
          >
            East
          </button>

          <div />
          <button
            type="button"
            role="tab"
            aria-selected={selected === "south"}
            onClick={() => setSelected("south")}
            onKeyDown={(e) => handleKeyDown(e, 2)}
            className={cn(
              "flex h-11 items-center justify-center rounded-[4px] border text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
              selected === "south"
                ? "border-[#125D60] bg-[#125D60] text-white"
                : "border-[#D9DEDA] bg-white text-[#1D211F] hover:border-[#125D60]"
            )}
          >
            South
          </button>
          <div />
        </div>
      </div>

      {/* Right Educational Readout */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10"
      >
        <div>
          <p className="text-[12px] font-medium tracking-wider text-[#125D60] uppercase">
            Traditional Vastu Overview
          </p>
          <h3 className="nv-h2 mt-2 text-[#1D211F]">{current.heading}</h3>

          <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-[#626A65]">
            <p>{current.considerations}</p>
            <p className="border-t border-[#D9DEDA] pt-4 text-[14.5px]">
              <strong className="font-medium text-[#1D211F]">Material &amp; Colour Notes:</strong>{" "}
              {current.materialsNote}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#D9DEDA] pt-5 sm:flex-row sm:items-center">
          <p className="max-w-md text-[12.5px] leading-normal text-[#626A65]">
            Traditional practices vary with actual floor plan degrees, surroundings,
            and usage. Personalized assessment is always recommended.
          </p>
          <LinkButton
            href="/book-consultation"
            variant="primary"
            size="md"
            arrow="up-right"
          >
            Assess your floor plan
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
