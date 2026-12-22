import Image from "next/image";
import { cn } from "@/lib/utils";

/** A photograph in a fixed-ratio frame. Set the ratio through `className`. */
export function Photo({
  src,
  alt,
  sizes,
  priority = false,
  className,
  imageClassName,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={cn("relative w-full overflow-hidden bg-line", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        className={cn("object-cover", priority && "settle", imageClassName)}
      />
    </div>
  );
}
