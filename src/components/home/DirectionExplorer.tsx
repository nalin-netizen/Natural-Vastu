"use client";

import { useState } from "react";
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
      "Light neutral finishes, uncluttered pathways, and balanced off-whites.",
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
    <div className="grid grid-cols-1 border-t border-b border-[#D9DEDA] lg:grid-cols-12">
      {/* Left Interactive Architectural Compass & Floor Grid */}
      <div className="border-b border-[#D9DEDA] py-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-10">
        <div className="flex items-center justify-between pb-5">
          <span className="nv-eyebrow text-[#125D60]">Floor Plan Grid</span>
          <span className="text-[12px] text-[#626A65]">Select an orientation</span>
        </div>

        <div
          className="mx-auto grid max-w-[330px] grid-cols-3 grid-rows-3 items-center gap-2.5"
          role="tablist"
          aria-label="Cardinal Directions"
        >
          <div />
          <button
            type="button"
            role="tab"
            aria-label="Select North orientation"
            aria-selected={selected === "north"}
            onClick={() => setSelected("north")}
            onKeyDown={(e) => handleKeyDown(e, 0)}
            className={cn(
              "flex h-10 items-center justify-center rounded-[2px] border text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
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
            aria-label="Select West orientation"
            aria-selected={selected === "west"}
            onClick={() => setSelected("west")}
            onKeyDown={(e) => handleKeyDown(e, 3)}
            className={cn(
              "flex h-10 items-center justify-center rounded-[2px] border text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
              selected === "west"
                ? "border-[#125D60] bg-[#125D60] text-white"
                : "border-[#D9DEDA] bg-white text-[#1D211F] hover:border-[#125D60]"
            )}
          >
            West
          </button>

          <div className="flex aspect-square items-center justify-center border border-[#D9DEDA] bg-white p-2.5">
            <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
              <rect
                x="6"
                y="6"
                width="88"
                height="88"
                fill="none"
                stroke="#1D211F"
                strokeWidth="1.15"
              />
              <line x1="35" y1="6" x2="35" y2="94" stroke="#D9DEDA" strokeWidth="1" />
              <line x1="65" y1="6" x2="65" y2="94" stroke="#D9DEDA" strokeWidth="1" />
              <line x1="6" y1="35" x2="94" y2="35" stroke="#D9DEDA" strokeWidth="1" />
              <line x1="6" y1="65" x2="94" y2="65" stroke="#D9DEDA" strokeWidth="1" />

              {selected === "north" && (
                <rect x="35" y="6" width="30" height="29" fill="#125D60" fillOpacity="0.16" stroke="#125D60" strokeWidth="1.3" />
              )}
              {selected === "east" && (
                <rect x="65" y="35" width="29" height="30" fill="#125D60" fillOpacity="0.16" stroke="#125D60" strokeWidth="1.3" />
              )}
              {selected === "south" && (
                <rect x="35" y="65" width="30" height="29" fill="#125D60" fillOpacity="0.16" stroke="#125D60" strokeWidth="1.3" />
              )}
              {selected === "west" && (
                <rect x="6" y="35" width="29" height="30" fill="#125D60" fillOpacity="0.16" stroke="#125D60" strokeWidth="1.3" />
              )}

              <circle cx="50" cy="50" r="3" fill="#125D60" />
            </svg>
          </div>

          <button
            type="button"
            role="tab"
            aria-label="Select East orientation"
            aria-selected={selected === "east"}
            onClick={() => setSelected("east")}
            onKeyDown={(e) => handleKeyDown(e, 1)}
            className={cn(
              "flex h-10 items-center justify-center rounded-[2px] border text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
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
            aria-label="Select South orientation"
            aria-selected={selected === "south"}
            onClick={() => setSelected("south")}
            onKeyDown={(e) => handleKeyDown(e, 2)}
            className={cn(
              "flex h-10 items-center justify-center rounded-[2px] border text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]",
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
        className="flex flex-col justify-between py-8 lg:col-span-7 lg:pl-12"
      >
        <div key={current.key} className="nv-fade-swap">
          <p className="nv-eyebrow text-[#125D60]">Traditional Context</p>
          <h3 className="nv-editorial-h2 mt-2 text-[#1D211F]">
            {current.heading}
          </h3>

          <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-[#626A65]">
            <p className="max-w-xl">{current.considerations}</p>
            <p className="border-t border-[#D9DEDA] pt-4 text-[14.5px]">
              <span className="font-medium text-[#1D211F]">Material &amp; Colour Notes:</span>{" "}
              {current.materialsNote}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#D9DEDA] pt-5 sm:flex-row sm:items-center">
          <p className="max-w-md text-[12.5px] leading-normal text-[#626A65]">
            Directional notes depend on magnetic north readings, plot surroundings, and
            property usage—never generic formulas.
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
