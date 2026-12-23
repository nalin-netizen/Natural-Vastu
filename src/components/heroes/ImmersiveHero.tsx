import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/ui/Layout";
import { LoadingImage } from "@/components/ui/LoadingImage";

/** Full-width photograph under a teal scrim, for the services landing page. */
export function ImmersiveHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  image: { src: string; alt: string; imageClassName?: string };
  children?: React.ReactNode;
}) {
  return (
    <section data-tone="teal" className="on-teal relative overflow-hidden bg-teal-deep text-white">
      <div className="absolute inset-0">
        <LoadingImage
          src={image.src}
          alt={image.alt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className={`settle object-cover ${image.imageClassName ?? "object-center"}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-teal-deep/50 bg-gradient-to-r md:bg-transparent from-teal-deep/95 via-teal-deep/80 to-teal-deep/35"
        />
      </div>

      <Container className="relative flex flex-col justify-between pt-5 pb-12 md:min-h-[420px] lg:min-h-[460px] lg:pt-6 lg:pb-16">
        <Breadcrumbs items={breadcrumbs} onDark />

        <div className="mt-8 max-w-[640px]">
          {eyebrow && <p className="eyebrow mb-3 text-on-teal">{eyebrow}</p>}
          <h1 className="type-page text-white">{title}</h1>
          {description && (
            <p className="mt-4 max-w-[52ch] text-on-teal md:text-[1.0625rem]">{description}</p>
          )}
          {children && <div className="mt-6 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
