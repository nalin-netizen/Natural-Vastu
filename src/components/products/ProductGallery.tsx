"use client";

import { useRef } from "react";
import { Maximize2, X } from "lucide-react";
import { LoadingImage } from "@/components/ui/LoadingImage";
import { Photo } from "@/components/ui/Photo";

/** Product photograph with a larger view in a native dialog. */
export function ProductGallery({ src, alt }: { src: string; alt: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <div className="relative">
        <Photo src={src} alt={alt} priority sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="absolute right-3 bottom-3 inline-flex min-h-11 items-center gap-2 rounded-base bg-white px-4 text-sm font-semibold transition-colors hover:text-teal"
        >
          <Maximize2 className="size-4" aria-hidden="true" />
          View larger
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        className="fade m-auto w-full max-w-4xl rounded-base bg-white p-3 shadow-overlay backdrop:bg-teal-deep/90"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="relative aspect-[4/3] w-full bg-skeleton">
          <LoadingImage src={src} alt={alt} fill sizes="90vw" className="object-contain" />
        </div>
        <button
          type="button"
          aria-label="Close larger image"
          onClick={() => dialogRef.current?.close()}
          className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-base bg-teal-deep text-white transition-colors hover:bg-teal"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
