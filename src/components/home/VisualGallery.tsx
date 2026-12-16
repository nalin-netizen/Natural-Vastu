"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useInViewOnce } from "@/lib/motion";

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
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const { ref: gridRef, isVisible: gridVisible, hydrated } =
    useInViewOnce<HTMLDivElement>();
  const shown = !hydrated || gridVisible;

  const openLightbox = (idx: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setLightboxIdx(idx);
  };

  const closeLightbox = () => {
    setLightboxIdx(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIdx]);

  const activeItem =
    lightboxIdx !== null ? (GALLERY_ITEMS[lightboxIdx] ?? null) : null;

  return (
    <>
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-6 md:grid-cols-12"
      >
        {GALLERY_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={(e) => openLightbox(idx, e.currentTarget)}
            aria-label={`Inspect photograph: ${item.caption}`}
            className={`group flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60] ${item.span}`}
            style={{
              opacity: shown ? 1 : 0,
              transform: shown ? "translate3d(0, 0, 0)" : "translate3d(0, 12px, 0)",
              transition: `opacity 540ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(idx * 65, 260)}ms, transform 540ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(idx * 65, 260)}ms`,
            }}
          >
            <div
              className={`relative w-full overflow-hidden border border-[#D9DEDA] bg-[#F8F7F4] transition-colors duration-250 group-hover:border-[#125D60]/50 ${item.aspect}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="eager"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
                sizes={
                  idx === 0
                    ? "(max-width: 768px) 100vw, 56vw"
                    : "(max-width: 768px) 100vw, 33vw"
                }
              />
              <span
                aria-hidden="true"
                className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-[4px] bg-white/95 text-[#202422] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Expand className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="mt-3 flex w-full items-baseline justify-between gap-4 border-t border-[#D9DEDA] pt-2.5 transition-colors duration-200 group-hover:border-[#125D60]">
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
          className="nv-fade-swap fixed inset-0 z-50 flex items-center justify-center bg-[#202422]/92 p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col bg-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0]?.clientX;
              touchStartXRef.current = null;
              if (startX === null || endX === undefined) return;
              const diff = startX - endX;
              if (Math.abs(diff) > 44) {
                setLightboxIdx((prev) =>
                  prev === null
                    ? 0
                    : diff > 0
                      ? (prev + 1) % GALLERY_ITEMS.length
                      : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                );
              }
            }}
          >
            <div
              key={activeItem.id}
              className="nv-fade-swap relative aspect-[16/10] w-full bg-[#202422]"
            >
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#D9DEDA] text-[#202422] transition-colors duration-150 hover:border-[#125D60] hover:text-[#125D60] active:scale-[0.97]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#D9DEDA] text-[#202422] transition-colors duration-150 hover:border-[#125D60] hover:text-[#125D60] active:scale-[0.97]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close photograph viewer"
                  onClick={closeLightbox}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#125D60] text-white transition-colors duration-150 hover:bg-[#173C3B] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]"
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
