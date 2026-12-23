import { LoadingImage } from "@/components/ui/LoadingImage";
import { cn } from "@/lib/utils";

/** A photograph in a fixed-ratio frame. Set the ratio through `className`; inside a `group` link it eases in on hover. */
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
    <div className={cn("relative w-full overflow-hidden rounded-base bg-skeleton", className)}>
      <LoadingImage
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        className={cn(
          "object-cover transition-transform duration-500 group-hover:scale-[1.02]",
          priority && "settle",
          imageClassName
        )}
      />
    </div>
  );
}
