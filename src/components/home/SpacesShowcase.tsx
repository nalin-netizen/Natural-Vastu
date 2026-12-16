import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PropertySegment } from "@/types/database";

const shortDescriptions: Record<string, string> = {
  residential: "Apartments, independent homes and villas.",
  commercial: "Offices, clinics and retail environments.",
  industrial: "Factories, warehouses and manufacturing units.",
  "plot-property": "Site orientation and pre-construction planning.",
};

export function SpacesShowcase({ segments }: { segments: PropertySegment[] }) {
  if (segments.length === 0) return null;

  const primary = segments.slice(0, 3);
  const plot = segments[3];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {primary.map((seg, idx) => {
          const title = seg.title.replace(" Vastu", "");
          const copy = shortDescriptions[seg.slug] || seg.summary;
          return (
            <Link
              key={seg.id}
              href={`/spaces/${seg.slug}`}
              className="group flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F7F4]">
                <Image
                  src={seg.image_url}
                  alt={seg.title}
                  fill
                  loading="eager"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 31vw"
                />
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#D9DEDA] pt-3.5">
                <div className="flex items-baseline gap-3">
                  <span className="text-[13px] font-medium text-[#125D60] tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-[19px] font-medium text-[#202422] transition-colors group-hover:text-[#125D60]">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-[14px] text-[#626A65]">{copy}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#125D60] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>

      {plot && (
        <Link
          href={`/spaces/${plot.slug}`}
          className="group grid grid-cols-1 items-center gap-6 border border-[#D9DEDA] bg-[#F8F7F4] p-5 transition-colors hover:border-[#125D60] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60] md:grid-cols-12 md:p-6"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#D9DEDA] md:col-span-4">
            <Image
              src={plot.image_url}
              alt={plot.title}
              fill
              loading="eager"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 92vw, 28vw"
            />
          </div>
          <div className="flex items-baseline justify-between gap-6 md:col-span-8">
            <div className="flex items-baseline gap-4">
              <span className="text-[13px] font-medium text-[#125D60] tabular-nums">
                04
              </span>
              <div>
                <h3 className="text-[20px] font-medium text-[#202422] transition-colors group-hover:text-[#125D60]">
                  {plot.title}
                </h3>
                <p className="mt-1 text-[14.5px] text-[#626A65]">
                  {plot.summary}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-[#125D60] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
        </Link>
      )}
    </div>
  );
}
