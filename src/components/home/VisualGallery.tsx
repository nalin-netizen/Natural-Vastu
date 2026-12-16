"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  span: string;
  aspect: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-entry",
    src: "/images/insight-remedies.jpg",
    alt: "Fluted teakwood doorframe meeting sandstone plinth and brushed brass threshold strip",
    caption: "Warm timber, honed sandstone, and flush brass detailing in natural side light.",
    category: "Architectural Detail",
    span: "md:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    id: "g-corridor",
    src: "/images/about-detail.jpg",
    alt: "Timber architectural corridor with warm indoor daylight",
    caption: "Measured timber proportions and uncluttered residential transitions.",
    category: "Spatial Proportion",
    span: "md:col-span-5",
    aspect: "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[300px]",
  },
  {
    id: "g-greenery",
    src: "/images/service-energy-vastu.jpg",
    alt: "Morning sunlight filtering across natural courtyard greenery",
    caption: "Biophilic daylight and breathable interior-exterior transitions.",
    category: "Daylight & Energy",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
  {
    id: "g-materials",
    src: "/images/service-colour-vastu.jpg",
    alt: "Selected architectural interior colour swatches and natural tonal samples",
    caption: "Room-wise colour palettes calibrated to natural orientation and light.",
    category: "Colour & Finishes",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
  {
    id: "g-instrument",
    src: "/images/service-advanced-remedies.jpg",
    alt: "Precision brushed brass architectural measurement calipers on neutral stone",
    caption: "Exact dimensional measurement and customized remedial balancing.",
    category: "Studio Precision",
    span: "md:col-span-4",
    aspect: "aspect-[4/3]",
  },
];

export function VisualGallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowRight")
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
        );
      else if (e.key === "ArrowLeft")
        setLightboxIdx((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIdx]);

  const activeItem =
    lightboxIdx !== null ? (GALLERY_ITEMS[lightboxIdx] ?? null) : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {GALLERY_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            aria-label={`Inspect photograph: ${item.caption}`}
            className={`group flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60] ${item.span}`}
          >
            <div className={`relative w-full overflow-hidden bg-[#F8F7F4] ${item.aspect}`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="eager"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                sizes={idx === 0 ? "(max-width: 768px) 100vw, 56vw" : "(max-width: 768px) 100vw, 33vw"}
              />
              <span
                aria-hidden="true"
                className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-white/90 text-[#202422] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              >
                <Expand className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-[#D9DEDA] pt-2.5">
              <span className="text-[12px] font-medium tracking-wider text-[#125D60] uppercase">
                {item.category}
              </span>
              <span className="text-[12.5px] text-[#626A65] tabular-nums">
                0{idx + 1}
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202422]/92 p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-[#202422]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-[#D9DEDA] bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="nv-eyebrow text-[#125D60]">{activeItem.category}</p>
                <p className="mt-1 text-[14.5px] text-[#202422]">
                  {activeItem.caption}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="mr-2 text-[14px] font-medium text-[#626A65] tabular-nums">
                  0{lightboxIdx + 1} / 0{GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + GALLERY_ITEMS.length) %
                        GALLERY_ITEMS.length
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#D9DEDA] text-[#202422] hover:border-[#125D60]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#D9DEDA] text-[#202422] hover:border-[#125D60]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Close photograph viewer"
                  onClick={() => setLightboxIdx(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#125D60] text-white hover:bg-[#173C3B]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
