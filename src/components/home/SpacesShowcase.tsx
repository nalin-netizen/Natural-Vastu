import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PropertySegment } from "@/types/database";

const shortDescriptions: Record<string, string> = {
  residential: "Apartments, independent homes and villas.",
  commercial: "Offices, clinics and retail environments.",
  industrial: "Factories, warehouses and production units.",
  "plot-property": "Site orientation and pre-construction planning.",
};

export function SpacesShowcase({ segments }: { segments: PropertySegment[] }) {
  if (segments.length === 0) return null;

  const spanClasses = [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-7",
  ];

  const aspectClasses = [
    "aspect-[16/10]",
    "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[300px]",
    "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[300px]",
    "aspect-[16/10]",
  ];

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12">
      {segments.slice(0, 4).map((seg, idx) => {
        const title = seg.title.replace(" Vastu", "");
        const copy = shortDescriptions[seg.slug] || seg.summary;
        const span = spanClasses[idx] || "md:col-span-6";
        const aspect = aspectClasses[idx] || "aspect-[16/10]";

        return (
          <Link
            key={seg.id}
            href={`/spaces/${seg.slug}`}
            className={`group flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60] ${span}`}
          >
            <div className={`relative w-full overflow-hidden bg-[#EDEEE9] ${aspect}`}>
              <Image
                src={seg.image_url}
                alt={seg.title}
                fill
                loading="eager"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                sizes={idx === 0 || idx === 3 ? "(max-width: 768px) 100vw, 56vw" : "(max-width: 768px) 100vw, 40vw"}
              />
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#D9DEDA] pt-3.5">
              <div className="flex items-baseline gap-4">
                <span className="font-editorial text-[17px] text-[#626A65] tabular-nums">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-[19px] font-medium text-[#1D211F] transition-colors group-hover:text-[#125D60]">
                    {title}
                  </h3>
                  <p className="mt-0.5 text-[13.5px] text-[#626A65]">{copy}</p>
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
