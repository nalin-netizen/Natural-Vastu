"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PropertySegment } from "@/types/database";
import { cn } from "@/lib/utils";

const shortDescriptions: Record<string, string> = {
  residential: "Apartments, independent homes and villas.",
  commercial: "Offices, clinics and retail environments.",
  industrial: "Factories, warehouses and production units.",
  "plot-property": "Site orientation and pre-construction planning.",
};

export function SpacesShowcase({ segments }: { segments: PropertySegment[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (segments.length === 0) return null;

  const active = segments[activeIndex] ?? segments[0];
  if (!active) return null;

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((idx + 1) % segments.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((idx - 1 + segments.length) % segments.length);
    }
  };

  return (
    <>
      {/* Desktop Interactive Split Composition */}
      <div className="hidden border border-[#D9DEDA] bg-white md:grid md:grid-cols-12">
        <div
          className="flex flex-col divide-y divide-[#D9DEDA] border-r border-[#D9DEDA] md:col-span-5"
          role="tablist"
          aria-label="Property Spaces We Serve"
        >
          {segments.map((seg, idx) => {
            const isSelected = idx === activeIndex;
            const title = seg.title.replace(" Vastu", "");
            const shortCopy = shortDescriptions[seg.slug] || seg.summary;
            return (
              <button
                key={seg.id}
                type="button"
                role="tab"
                id={`space-tab-${seg.slug}`}
                aria-selected={isSelected}
                aria-controls={`space-panel-${seg.slug}`}
                onClick={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={cn(
                  "group relative flex flex-1 items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60]",
                  isSelected ? "bg-[#F7F6F2]" : "bg-white hover:bg-[#F7F6F2]/50"
                )}
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 left-0 w-[3px] bg-[#125D60]"
                  />
                )}
                <div className="min-w-0">
                  <span className="text-[11.5px] font-medium text-[#125D60]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1 text-[19px] font-medium text-[#1D211F]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#626A65]">{shortCopy}</p>
                </div>
                <ArrowUpRight
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform duration-200",
                    isSelected
                      ? "translate-x-0.5 -translate-y-0.5 text-[#125D60]"
                      : "text-[#626A65] group-hover:text-[#125D60]"
                  )}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`space-panel-${active.slug}`}
          aria-labelledby={`space-tab-${active.slug}`}
          className="flex flex-col md:col-span-7"
        >
          <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-[#EDEEE9]">
            <Image
              key={active.image_url}
              src={active.image_url}
              alt={active.title}
              fill
              className="object-cover transition-opacity duration-300"
              sizes="(max-width: 1280px) 58vw, 760px"
            />
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-[#D9DEDA] bg-white px-6 py-4">
            <p className="text-[14.5px] text-[#626A65]">
              <strong className="font-medium text-[#1D211F]">{active.title}:</strong>{" "}
              {shortDescriptions[active.slug] || active.summary}
            </p>
            <Link
              href={`/spaces/${active.slug}`}
              className="group inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-[#125D60] hover:text-[#173C3B]"
            >
              <span>Explore space</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Stacked Cards (Touch-friendly, zero hover dependency) */}
      <div className="grid grid-cols-1 gap-5 md:hidden">
        {segments.map((seg) => (
          <Link
            key={seg.id}
            href={`/spaces/${seg.slug}`}
            className="group block border border-[#D9DEDA] bg-white"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDEEE9]">
              <Image
                src={seg.image_url}
                alt={seg.title}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#D9DEDA] px-5 py-4">
              <div>
                <h3 className="text-[17.5px] font-medium text-[#1D211F]">
                  {seg.title.replace(" Vastu", "")}
                </h3>
                <p className="mt-0.5 text-[13.5px] text-[#626A65]">
                  {shortDescriptions[seg.slug] || seg.summary}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#125D60]" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
