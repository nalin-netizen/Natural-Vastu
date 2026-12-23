import { DirectionalPlan } from "@/components/illustrations/DirectionalPlan";
import { ProductDrawing } from "@/components/illustrations/ProductDrawing";
import { VastuMandala } from "@/components/illustrations/VastuMandala";
import { LoadingImage } from "@/components/ui/LoadingImage";
import { DIRECTIONAL_PLANS } from "@/data/directional-plans";
import { cn } from "@/lib/utils";

const home = DIRECTIONAL_PLANS.residential!;

const photographs: Record<string, { src: string; alt: string }> = {
  "vastu-visit": {
    src: "/images/vastu-directional-compass.jpg",
    alt: "Open brass compass in low sunlight on weathered wood",
  },
  "colour-vastu": {
    src: "/images/pigment-bowls.jpg",
    alt: "Metal bowls of yellow, red, violet and pink pigment",
  },
};

const drawings: Record<string, React.ReactNode> = {
  "vastu-dosh-nivaran": (
    <DirectionalPlan plan={home} highlight={["ne", "se", "sw"]} className="h-full max-h-[34rem] w-full" />
  ),
  "vastu-products": (
    <ProductDrawing category="vastu-yantra" className="h-full max-h-[30rem] w-full text-teal" />
  ),
  "energy-vastu": <DirectionalPlan plan={home} overlay className="h-full max-h-[34rem] w-full" />,
  "advanced-remedies": <VastuMandala className="h-full max-h-[34rem] w-full" />,
};

/** What represents each service: a photograph for two of them, an original drawing for the rest. */
export function ServiceVisual({
  slug,
  sizes = "(min-width: 1024px) 42vw, 100vw",
  priority = false,
  className,
}: {
  slug: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const photograph = photographs[slug];
  return (
    <div className={cn("relative overflow-hidden bg-white", className)}>
      {photograph ? (
        <LoadingImage
          src={photograph.src}
          alt={photograph.alt}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center border border-line p-5 lg:p-8">{drawings[slug]}</div>
      )}
    </div>
  );
}
