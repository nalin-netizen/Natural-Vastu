import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";

/**
 * Type B Hero: Editorial split layout for About, individual services, learning and product focus.
 */
export function EditorialHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  caption,
  tone = "ivory",
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  image: { src: string; alt: string; className?: string; imageClassName?: string };
  caption?: string;
  tone?: "ivory" | "white";
  children?: React.ReactNode;
}) {
  return (
    <section
      className={
        tone === "white" ? "border-b border-line bg-white" : "border-b border-line bg-ivory"
      }
    >
      <Container className="pt-5 pb-12 lg:pt-7 lg:pb-16">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-6 grid items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            {eyebrow && <p className="eyebrow mb-3 text-teal">{eyebrow}</p>}
            <h1 className="type-page max-w-[18ch]">{title}</h1>
            {description && (
              <p className="mt-4 max-w-[52ch] text-base text-muted md:text-lg">{description}</p>
            )}
            {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
          </div>

          <div className="lg:col-span-6">
            <Photo
              src={image.src}
              alt={image.alt}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={image.className ?? "aspect-[16/10]"}
              imageClassName={image.imageClassName}
            />
            {caption && (
              <p className="type-caption mt-2.5 border-l-2 border-teal pl-3 text-muted">{caption}</p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
