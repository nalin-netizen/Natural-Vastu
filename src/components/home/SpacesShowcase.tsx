"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PropertySegment } from "@/types/database";

const shortDescriptions: Record<string, string> = {
  residential: "Apartments, independent homes and villas.",
  commercial: "Offices, clinics and retail environments.",
  industrial: "Factories, warehouses and manufacturing units.",
};

/**
 * V11 Spaces We Serve:
 * - Desktop: Three expanding architectural photo panels (34 / 33 / 33 -> 44 / 28 / 28 on hover or focus)
 * - Mobile: Stacked full-width 4:3 panels without expansion
 */
export function SpacesShowcase({ segments }: { segments: PropertySegment[] }) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const primarySegments = segments.filter((s) =>
    ["residential", "commercial", "industrial"].includes(s.slug)
  );
  const plotSegment = segments.find((s) => s.slug === "plot-property");

  if (primarySegments.length === 0) return null;

  return (
    <div>
      {/* Desktop: Three expanding architectural panels (never generic cards) */}
      <div
        className="hidden gap-4 lg:flex lg:h-[500px]"
        onMouseLeave={() => setActiveSlug(null)}
      >
        {primarySegments.map((seg, idx) => {
          const isActive = activeSlug === seg.slug;
          const hasActive = activeSlug !== null;
          const basis = !hasActive
            ? idx === 0
              ? "34%"
              : "33%"
            : isActive
              ? "44%"
              : "28%";

          const title = seg.title.replace(" Vastu", "");
          const copy = shortDescriptions[seg.slug] || seg.summary;

          return (
            <Link
              key={seg.id}
              href={`/spaces/${seg.slug}`}
              onMouseEnter={() => setActiveSlug(seg.slug)}
              onFocus={() => setActiveSlug(seg.slug)}
              onBlur={() => setActiveSlug(null)}
              style={{
                flexBasis: basis,
                transition:
                  "flex-basis 460ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className={cn(
                "group relative flex min-w-0 shrink-0 grow-0 flex-col justify-end overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]",
                isActive && "border-[#125D60]"
              )}
            >
              <Image
                src={seg.image_url}
                alt={seg.title}
                fill
                loading="eager"
                className={cn(
                  "object-cover transition-transform duration-480 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive ? "scale-[1.025]" : "scale-100 group-hover:scale-[1.025]"
                )}
                sizes="(max-width: 1280px) 36vw, 42vw"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171B19]/82 via-[#171B19]/24 to-transparent transition-opacity duration-300"
              />

              <div className="relative z-10 flex items-end justify-between gap-4 p-6 text-white">
                <div className="min-w-0">
                  <span className="text-[12px] font-medium tracking-widest text-white/75 uppercase tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1 text-[24px] font-semibold tracking-[-0.02em] text-white">
                    {title}
                  </h3>
                  <p className="mt-1 max-w-xs text-[14px] leading-snug text-white/85">
                    {copy}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/35 bg-white/10 text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Mobile & Tablet: Stacked full-width 4:3 panels without expansion */}
      <div className="grid grid-cols-1 gap-8 lg:hidden">
        {primarySegments.map((seg, idx) => {
          const title = seg.title.replace(" Vastu", "");
          const copy = shortDescriptions[seg.slug] || seg.summary;
          return (
            <Link
              key={seg.id}
              href={`/spaces/${seg.slug}`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2]">
                <Image
                  src={seg.image_url}
                  alt={seg.title}
                  fill
                  loading="eager"
                  className="object-cover"
                  sizes="100vw"
                />
              </div>

              <div className="mt-3.5 flex items-baseline justify-between gap-4 border-t border-[#D9DEDA] pt-3">
                <div className="flex items-baseline gap-3">
                  <span className="text-[12.5px] font-semibold text-[#125D60] tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-[19px] font-semibold text-[#202422] group-hover:text-[#125D60]">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-[14px] text-[#626A65]">{copy}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#125D60]"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Subtle architectural footer link for Plot & Property */}
      {plotSegment && (
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[#D9DEDA] pt-5 sm:flex-row sm:items-center">
          <p className="text-[14px] text-[#626A65]">
            Evaluating land before purchase or construction?
          </p>
          <Link href={`/spaces/${plotSegment.slug}`} className="group nv-link">
            <span>Explore {plotSegment.title}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </div>
  );
}
