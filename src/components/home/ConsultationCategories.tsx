import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PropertySegment } from "@/types/database";

function CategoryPlanSvg({ slug }: { slug: string }) {
  return (
    <svg
      viewBox="0 0 120 84"
      className="h-16 w-24 shrink-0"
      aria-hidden="true"
    >
      <rect x="6" y="6" width="108" height="72" fill="#F8F6F0" stroke="#DDDCD4" strokeWidth="1" />
      <path d="M6 14 V6 H14 M106 6 H114 V14 M114 70 V78 H106 M14 78 H6 V70" fill="none" stroke="#A68A55" strokeWidth="1.2" />

      {slug === "residential" && (
        <>
          <line x1="48" y1="6" x2="48" y2="78" stroke="#DDDCD4" strokeWidth="1" />
          <line x1="6" y1="42" x2="114" y2="42" stroke="#DDDCD4" strokeWidth="1" />
          <rect x="40" y="28" width="28" height="28" fill="#FFFFFF" stroke="#125D60" strokeWidth="1.2" />
          <circle cx="54" cy="42" r="5" fill="none" stroke="#A68A55" strokeWidth="1" />
        </>
      )}

      {slug === "commercial" && (
        <>
          <rect x="16" y="16" width="32" height="22" fill="#FFFFFF" stroke="#125D60" strokeWidth="1.1" />
          <rect x="56" y="16" width="48" height="22" fill="none" stroke="#DDDCD4" strokeWidth="1" />
          <line x1="16" y1="52" x2="104" y2="52" stroke="#125D60" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="60" cy="64" r="5" fill="none" stroke="#A68A55" strokeWidth="1.1" />
        </>
      )}

      {slug === "industrial" && (
        <>
          <rect x="14" y="14" width="60" height="56" fill="#FFFFFF" stroke="#125D60" strokeWidth="1.1" />
          <line x1="34" y1="14" x2="34" y2="70" stroke="#DDDCD4" strokeWidth="1" />
          <line x1="54" y1="14" x2="54" y2="70" stroke="#DDDCD4" strokeWidth="1" />
          <rect x="82" y="14" width="24" height="24" fill="none" stroke="#A68A55" strokeWidth="1.1" />
          <path d="M82 54 H106 M98 49 L106 54 L98 59" fill="none" stroke="#125D60" strokeWidth="1.2" />
        </>
      )}

      {slug === "plot-property" && (
        <>
          <polygon points="16,66 24,18 102,16 96,68" fill="#FFFFFF" stroke="#125D60" strokeWidth="1.2" />
          <line x1="60" y1="10" x2="60" y2="74" stroke="#A68A55" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="12" y1="42" x2="108" y2="42" stroke="#A68A55" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="60" cy="42" r="4" fill="#125D60" />
        </>
      )}
    </svg>
  );
}

/**
 * V13.0 Section 17 — Consultation Categories (Consultation-first, never real-estate listings).
 */
export function ConsultationCategories({ segments }: { segments: PropertySegment[] }) {
  if (segments.length === 0) return null;

  return (
    <div className="grid grid-cols-1 divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4] bg-white md:grid-cols-2 md:divide-x">
      {segments.map((seg, idx) => (
        <Link
          key={seg.id}
          href={`/spaces/${seg.slug}`}
          className="group flex flex-col justify-between gap-6 p-6 transition-colors duration-200 hover:bg-[#F8F6F0] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] sm:p-8"
        >
          <div className="flex items-start justify-between gap-6">
            <div>
              <span className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase tabular-nums">
                0{idx + 1} · Consultation Scope
              </span>
              <h3 className="nv-h3 mt-2 text-[#202622] transition-colors group-hover:text-[#125D60]">
                {seg.title}
              </h3>
              <p className="mt-2 max-w-[44ch] text-[14.5px] leading-relaxed text-[#646B65]">
                {seg.summary}
              </p>
            </div>

            <CategoryPlanSvg slug={seg.slug} />
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#DDDCD4] pt-4">
            <span className="text-[13px] text-[#646B65]">
              {seg.slug === "residential" && "Entrances · Kitchens · Bedrooms · Daylight"}
              {seg.slug === "commercial" && "Reception · Leadership · Desks · Cash Flow"}
              {seg.slug === "industrial" && "Gates · Machinery · Utilities · Dispatch"}
              {seg.slug === "plot-property" && "Road Axis · Shape · Slope · Pre-Purchase"}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#125D60]">
              <span>View Scope</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
