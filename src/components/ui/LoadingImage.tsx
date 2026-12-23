"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";
import { ImageOff } from "lucide-react";
import { fadeIn } from "@/lib/motion";

/** next/image that fades in when it arrives late and leaves a quiet placeholder if it fails. */
export function LoadingImage({ alt, ...props }: ImageProps) {
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const alreadyShown = useRef(false);

  useLayoutEffect(() => {
    alreadyShown.current = imageRef.current?.complete ?? false;
  }, []);

  if (failedSrc === props.src) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        className="absolute inset-0 grid place-items-center text-muted"
      >
        <ImageOff className="size-6 stroke-[1.5]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <Image
      {...props}
      ref={imageRef}
      alt={alt}
      onLoad={() => {
        // Lead photographs are painted straight away; fading them would only delay them.
        if (!props.priority && !alreadyShown.current) fadeIn(imageRef.current);
      }}
      onError={() => setFailedSrc(props.src)}
    />
  );
}
