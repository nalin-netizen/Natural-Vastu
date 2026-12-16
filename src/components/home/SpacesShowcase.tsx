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

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
      {segments.slice(0, 4).map((seg, idx) => {
        const title = seg.title.replace(" Vastu", "");
        const copy = shortDescriptions[seg.slug] || seg.summary;
        return (
          <Link
            key={seg.id}
            href={`/spaces/${seg.slug}`}
            className="group flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9DEDA] bg-[#F8F7F4]">
              <Image
                src={seg.image_url}
                alt={seg.title}
                fill
                loading="eager"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 46vw"
              />
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#D9DEDA] pt-3.5">
              <div className="flex items-baseline gap-3.5">
                <span className="text-[13px] font-semibold text-[#125D60] tabular-nums">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-[20px] font-medium text-[#202422] transition-colors group-hover:text-[#125D60]">
                    {title}
                  </h3>
                  <p className="mt-0.5 text-[14.5px] text-[#626A65]">{copy}</p>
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
  );
}
