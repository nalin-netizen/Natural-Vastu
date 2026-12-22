import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/ui/Layout";

/**
 * Type A Hero: Immersive photographic composition with controlled contrast scrim.
 * Height 380px-520px on desktop for major brand and service landing pages.
 */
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
  breadcrumbs?: BreadcrumbItem[];
  image: { src: string; alt: string; imageClassName?: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="on-teal relative overflow-hidden border-b border-line bg-teal-deep text-white">
      <div className="absolute inset-0">
        <Image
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
          className="absolute inset-0 bg-gradient-to-r from-[#173C3B]/92 via-[#173C3B]/78 to-[#173C3B]/40"
        />
      </div>

      <Container className="relative flex min-h-[360px] flex-col justify-between pt-6 pb-12 md:min-h-[420px] lg:min-h-[480px] lg:pt-8 lg:pb-16">
        {breadcrumbs ? (
          <div className="[&_a]:text-on-teal [&_a:hover]:text-white [&_li]:text-white/75 [&_span]:text-white">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        ) : (
          <div />
        )}

        <div className="mt-8 max-w-[640px]">
          {eyebrow && <p className="eyebrow mb-3 text-on-teal">{eyebrow}</p>}
          <h1 className="type-page text-white">{title}</h1>
          {description && (
            <p className="mt-4 max-w-[52ch] text-base text-on-teal md:text-lg">{description}</p>
          )}
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
