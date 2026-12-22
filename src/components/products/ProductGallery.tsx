"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

/**
 * Accessible product image display with clean lightbox zoom.
 */
export function ProductGallery({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <div className="group relative border border-line bg-ivory">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="settle object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Inspect larger image of ${alt}`}
          className="absolute right-3 bottom-3 inline-flex min-h-10 items-center gap-2 border border-line bg-white/95 px-3.5 text-xs font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
        >
          <Maximize2 className="size-3.5" aria-hidden="true" />
          View larger
        </button>
      </div>
      {caption && <p className="type-caption mt-2.5 text-muted">{caption}</p>}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fade fixed inset-0 z-50 flex items-center justify-center bg-[#173C3B]/92 p-4 md:p-10"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 inline-flex size-11 items-center justify-center border border-white/25 bg-teal-deep text-white transition-colors hover:bg-white hover:text-teal-deep"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          <div
            className="relative max-h-[85vh] w-full max-w-4xl border border-white/20 bg-white p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image src={src} alt={alt} fill sizes="90vw" className="object-contain" />
            </div>
            <p className="type-caption px-2 pt-2 text-muted">{alt}</p>
          </div>
        </div>
      )}
    </>
  );
}
