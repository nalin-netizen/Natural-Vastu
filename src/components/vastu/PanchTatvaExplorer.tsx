"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface TatvaElement {
  id: "prithvi" | "jal" | "agni" | "vayu" | "akash";
  num: string;
  sanskrit: string;
  english: string;
  directions: string;
  swatchHex: string;
  qualities: string;
  traditionalRole: string;
  spatialConsideration: string;
}

const ELEMENTS: readonly TatvaElement[] = [
  {
    id: "prithvi",
    num: "01",
    sanskrit: "Prithvi",
    english: "Earth",
    directions: "South-West · Grounding & Stability",
    swatchHex: "#A68A55",
    qualities: "Mass, structure, endurance, and grounded stillness",
    traditionalRole:
      "In traditional Vastu Shastra, Prithvi corresponds to physical stability, solid masonry proportions, and grounded primary rooms such as master bedrooms or executive cabins.",
    spatialConsideration:
      "Evaluated through structural massing, floor levels, earthy natural finishes, and balanced placement of heavy storage.",
  },
  {
    id: "jal",
    num: "02",
    sanskrit: "Jal",
    english: "Water",
    directions: "North & North-East · Flow & Clarity",
    swatchHex: "#125D60",
    qualities: "Fluidity, openness, cooling, and unobstructed circulation",
    traditionalRole:
      "Jal represents calm flow, clear circulation, and openness toward natural morning daylight and fresh movement across northern sectors.",
    spatialConsideration:
      "Reviewed alongside water storage orientation, entrance transitions, uncluttered floor areas, and lighter tonal finishes.",
  },
  {
    id: "agni",
    num: "03",
    sanskrit: "Agni",
    english: "Fire",
    directions: "South-East · Warmth & Transformation",
    swatchHex: "#9A4A2E",
    qualities: "Thermal energy, illumination, cooking, and electrical activity",
    traditionalRole:
      "Agni governs heat, culinary preparation, and active energy distribution in residential kitchens, utility panels, and industrial thermal zones.",
    spatialConsideration:
      "Assessed through kitchen orientation, ventilation exhaust, natural warm tones, and safe electrical zone placement.",
  },
  {
    id: "vayu",
    num: "04",
    sanskrit: "Vayu",
    english: "Air",
    directions: "North-West · Movement & Ventilation",
    swatchHex: "#6D847E",
    qualities: "Cross-ventilation, movement, adaptability, and dispatch",
    traditionalRole:
      "Vayu relates to airflow, seasonal cross-ventilation, guest transitions, and active movement of goods or personnel.",
    spatialConsideration:
      "Examined through window openings, airflow corridors, guest rooms, and dispatch bays in commercial or industrial sites.",
  },
  {
    id: "akash",
    num: "05",
    sanskrit: "Akash",
    english: "Space",
    directions: "Brahmasthan (Center) · Openness",
    swatchHex: "#E9E2D5",
    qualities: "Spaciousness, light, acoustic calm, and central proportion",
    traditionalRole:
      "Akash signifies the central Brahmasthan—traditionally kept open, bright, and uncluttered so surrounding functional zones connect harmoniously.",
    spatialConsideration:
      "Evaluated through ceiling height, central courtyard openness, daylight penetration, and avoiding heavy central obstructions.",
  },
] as const;

function TatvaSymbol({ id, active }: { id: TatvaElement["id"]; active: boolean }) {
  const stroke = active ? "#FFFFFF" : "#125D60";
  const accent = active ? "#E9E2D5" : "#A68A55";

  return (
    <svg
      viewBox="0 0 48 48"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      {id === "prithvi" && (
        <>
          <rect x="9" y="9" width="30" height="30" fill="none" stroke={stroke} strokeWidth="1.5" />
          <line x1="9" y1="24" x2="39" y2="24" stroke={accent} strokeWidth="1.2" />
          <line x1="24" y1="9" x2="24" y2="39" stroke={accent} strokeWidth="1.2" />
        </>
      )}
      {id === "jal" && (
        <>
          <circle cx="24" cy="24" r="15" fill="none" stroke={stroke} strokeWidth="1.5" />
          <path d="M13 24 Q18.5 19 24 24 T35 24" fill="none" stroke={accent} strokeWidth="1.4" />
          <path d="M15 30 Q19.5 26 24 30 T33 30" fill="none" stroke={stroke} strokeWidth="1.2" />
        </>
      )}
      {id === "agni" && (
        <>
          <polygon points="24,8 40,37 8,37" fill="none" stroke={stroke} strokeWidth="1.5" />
          <polygon points="24,18 32,33 16,33" fill="none" stroke={accent} strokeWidth="1.2" />
        </>
      )}
      {id === "vayu" && (
        <>
          <line x1="8" y1="16" x2="36" y2="16" stroke={stroke} strokeWidth="1.5" />
          <path d="M8 24 H34 C38 24 38 18 34 18" fill="none" stroke={accent} strokeWidth="1.4" />
          <line x1="12" y1="32" x2="40" y2="32" stroke={stroke} strokeWidth="1.5" />
        </>
      )}
      {id === "akash" && (
        <>
          <circle cx="24" cy="24" r="16" fill="none" stroke={stroke} strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="24" cy="24" r="7" fill="none" stroke={accent} strokeWidth="1.5" />
          <circle cx="24" cy="24" r="2" fill={stroke} />
        </>
      )}
    </svg>
  );
}

/**
 * V13.0 Section 15 — Panch Tatva (Five Elements in Vastu Tradition).
 * Interactive 5-element editorial switcher without generic card grids.
 */
export function PanchTatvaExplorer() {
  const [selectedId, setSelectedId] = useState<TatvaElement["id"]>("prithvi");
  const active = ELEMENTS.find((e) => e.id === selectedId) ?? ELEMENTS[0];
  if (!active) return null;

  return (
    <div className="border border-[#DDDCD4] bg-white">
      {/* 5-Element Interactive Selector Row */}
      <div
        role="tablist"
        aria-label="Panch Tatva Five Elements"
        className="grid grid-cols-1 divide-y divide-[#DDDCD4] border-b border-[#DDDCD4] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0"
      >
        {ELEMENTS.map((el) => {
          const isSelected = el.id === active.id;
          return (
            <button
              key={el.id}
              type="button"
              role="tab"
              id={`tatva-tab-${el.id}`}
              aria-selected={isSelected}
              aria-controls={`tatva-panel-${el.id}`}
              onClick={() => setSelectedId(el.id)}
              className={cn(
                "flex items-center justify-between gap-4 px-5 py-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] lg:flex-col lg:items-start",
                isSelected
                  ? "bg-[#173C3B] text-white"
                  : "bg-[#F8F6F0] text-[#202622] hover:bg-white"
              )}
            >
              <div className="flex w-full items-center justify-between gap-3">
                <span
                  className={cn(
                    "text-[12px] font-semibold tracking-wider uppercase tabular-nums",
                    isSelected ? "text-[#E9E2D5]" : "text-[#125D60]"
                  )}
                >
                  {el.num}
                </span>
                <TatvaSymbol id={el.id} active={isSelected} />
              </div>

              <div className="lg:mt-4">
                <span className="block text-[18px] font-semibold">
                  {el.sanskrit}
                </span>
                <span
                  className={cn(
                    "block text-[13px]",
                    isSelected ? "text-[#D7E4E1]" : "text-[#646B65]"
                  )}
                >
                  {el.english}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Element Detail Panel */}
      <div
        key={active.id}
        id={`tatva-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`tatva-tab-${active.id}`}
        className="nv-fade-swap grid grid-cols-1 divide-y divide-[#DDDCD4] lg:grid-cols-12 lg:divide-x lg:divide-y-0"
      >
        <div className="p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 border border-[#DDDCD4]"
              style={{ backgroundColor: active.swatchHex }}
            />
            <span className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase">
              {active.directions}
            </span>
          </div>

          <h3 className="nv-h2 mt-3 text-[#202622]">
            {active.sanskrit} · {active.english}
          </h3>

          <p className="mt-2 text-[14.5px] font-medium text-[#202622]">
            {active.qualities}
          </p>

          <p className="mt-6 border-t border-[#DDDCD4] pt-4 text-[12.5px] text-[#646B65]">
            Presented as a traditional Vastu Shastra conceptual framework. Element
            balancing is always assessed relative to your full floor plan.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-5">
            <div>
              <p className="text-[12px] font-semibold tracking-wider text-[#646B65] uppercase">
                Traditional Principle
              </p>
              <p className="nv-prose mt-2">{active.traditionalRole}</p>
            </div>

            <div className="border-t border-[#DDDCD4] pt-5">
              <p className="text-[12px] font-semibold tracking-wider text-[#646B65] uppercase">
                How It Is Reviewed In Practice
              </p>
              <p className="nv-prose mt-2">{active.spatialConsideration}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DDDCD4] pt-5">
            <span className="text-[13px] text-[#646B65]">
              Want to assess elemental balance across your floor plan?
            </span>
            <Link
              href={`/book-consultation?service=${encodeURIComponent("Energy Vastu")}`}
              className="group nv-link"
            >
              <span>Request an Assessment</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
