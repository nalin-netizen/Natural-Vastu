"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { ParallaxMedia } from "@/components/motion/ParallaxMedia";
import { useInViewOnce } from "@/lib/motion";

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspect: string;
}

const LEFT_COLUMN_ITEMS: GalleryItem[] = [
  {
    id: "g-entry",
    src: "/images/insight-remedies.jpg",
    alt: "Fluted teakwood doorframe meeting sandstone plinth and brushed brass threshold strip",
    caption: "Warm timber, honed sandstone, and flush brass detailing in natural side light.",
    category: "Architectural Detail",
    aspect: "aspect-[16/10]",
  },
  {
    id: "g-greenery",
    src: "/images/service-energy-vastu.jpg",
    alt: "Morning sunlight filtering across natural courtyard greenery",
    caption: "Biophilic daylight and breathable interior transitions.",
    category: "Daylight & Ventilation",
    aspect: "aspect-[4/5]",
  },
];

const RIGHT_COLUMN_ITEMS: GalleryItem[] = [
  {
    id: "g-corridor",
    src: "/images/about-detail.jpg",
    alt: "Timber architectural corridor with warm indoor daylight",
    caption: "Measured timber proportions and calm residential circulation.",
    category: "Spatial Proportion",
    aspect: "aspect-[4/5]",
  },
  {
    id: "g-materials",
    src: "/images/service-colour-vastu.jpg",
    alt: "Selected architectural interior colour swatches and natural tonal samples",
    caption: "Room-wise colour palettes calibrated to natural orientation and light.",
    category: "Colour & Finishes",
    aspect: "aspect-[16/10]",
  },
  {
    id: "g-instrument",
    src: "/images/service-advanced-remedies.jpg",
    alt: "Precision brushed brass architectural measurement calipers on neutral stone",
    caption: "Exact dimensional measurement and customized remedial balancing.",
    category: "Studio Precision",
    aspect: "aspect-square",
  },
];

const ALL_GALLERY_ITEMS: GalleryItem[] = [
  ...LEFT_COLUMN_ITEMS,
  ...RIGHT_COLUMN_ITEMS,
];

/**
 * V11 Spaces & Perspective Gallery:
 * - Asymmetric 2-column desktop grid mixing 4:5 portrait, 16:10 landscape, and 1:1 detail crops
 * - Subtle hover scale (1.018), soft overlay (max 0.16), caption arrow (+4px)
 * - Accessible Lightbox with Tab focus trap, Escape close, keyboard arrows, and touch swipe
 */
export function VisualGallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const { ref: gridRef, isVisible: gridVisible, hydrated } =
    useInViewOnce<HTMLDivElement>();
  const shown = !hydrated || gridVisible;

  const openLightbox = (itemId: string, trigger: HTMLButtonElement) => {
    const idx = ALL_GALLERY_ITEMS.findIndex((item) => item.id === itemId);
    if (idx < 0) return;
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
        return;
      }
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev + 1) % ALL_GALLERY_ITEMS.length
        );
        return;
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? 0
            : (prev - 1 + ALL_GALLERY_ITEMS.length) % ALL_GALLERY_ITEMS.length
        );
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first && last) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last && first) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIdx]);

  const activeItem =
    lightboxIdx !== null ? (ALL_GALLERY_ITEMS[lightboxIdx] ?? null) : null;

  const renderTile = (item: GalleryItem, displayNum: number, delayIdx: number) => (
    <button
      key={item.id}
      type="button"
      onClick={(e) => openLightbox(item.id, e.currentTarget)}
      aria-label={`Inspect photograph: ${item.caption}`}
      className="group flex w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translate3d(0, 0, 0)" : "translate3d(0, 12px, 0)",
        transition: `opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(delayIdx * 70, 260)}ms, transform 520ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(delayIdx * 70, 260)}ms`,
      }}
    >
      <div
        className={`relative w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2] transition-colors duration-220 group-hover:border-[#125D60]/60 ${item.aspect}`}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          loading="eager"
          className="object-cover transition-transform duration-420 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.018] group-focus-visible:scale-[1.018]"
          sizes="(max-width: 768px) 100vw, 46vw"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#171B19] opacity-0 transition-opacity duration-400 group-hover:opacity-[0.14]"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-[3px] bg-white/95 text-[#202422] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="mt-3 flex w-full items-baseline justify-between gap-4 border-t border-[#D9DEDA] pt-2.5 transition-colors duration-200 group-hover:border-[#125D60]">
        <div className="min-w-0">
          <span className="text-[12px] font-medium tracking-wider text-[#125D60] uppercase">
            {item.category}
          </span>
          <p className="mt-0.5 text-[14px] text-[#626A65]">{item.caption}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-medium text-[#626A65] tabular-nums">
          <span>0{displayNum}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#125D60]"
            aria-hidden="true"
          />
        </span>
      </div>
    </button>
  );

  return (
    <>
      <div
        ref={gridRef}
        className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 lg:gap-12"
      >
        {/* Left Asymmetric Column */}
        <div className="space-y-8 md:col-span-7 lg:space-y-12">
          {LEFT_COLUMN_ITEMS.map((item, idx) =>
            renderTile(item, idx + 1, idx)
          )}
        </div>

        {/* Right Asymmetric Column with subtle max 18px desktop parallax */}
        <ParallaxMedia maxShiftPx={18} className="md:col-span-5">
          <div className="space-y-8 lg:space-y-12">
            {RIGHT_COLUMN_ITEMS.map((item, idx) =>
              renderTile(item, LEFT_COLUMN_ITEMS.length + idx + 1, idx + 1)
            )}
          </div>
        </ParallaxMedia>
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
            ref={dialogRef}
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
                      ? (prev + 1) % ALL_GALLERY_ITEMS.length
                      : (prev - 1 + ALL_GALLERY_ITEMS.length) %
                        ALL_GALLERY_ITEMS.length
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
                  0{lightboxIdx + 1} / 0{ALL_GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + ALL_GALLERY_ITEMS.length) %
                        ALL_GALLERY_ITEMS.length
                    )
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#D9DEDA] text-[#202422] transition-colors duration-150 hover:border-[#125D60] hover:text-[#125D60] active:scale-[0.97]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % ALL_GALLERY_ITEMS.length)
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#D9DEDA] text-[#202422] transition-colors duration-150 hover:border-[#125D60] hover:text-[#125D60] active:scale-[0.97]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close photograph viewer"
                  onClick={closeLightbox}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] bg-[#125D60] text-white transition-colors duration-150 hover:bg-[#173C3B] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60]"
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
