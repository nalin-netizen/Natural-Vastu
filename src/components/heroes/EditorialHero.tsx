import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";

/** Split page header: text beside one photograph. */
export function EditorialHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  caption,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  image: { src: string; alt: string; imageClassName?: string };
  caption?: string;
  children?: React.ReactNode;
}) {
  return (
    <section data-tone="ivory" className="bg-ivory">
      <Container className="pt-5 pb-12 lg:pt-6 lg:pb-16">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-8 grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div>
            {eyebrow && <p className="eyebrow mb-3 text-teal">{eyebrow}</p>}
            <h1 className="type-page max-w-[18ch]">{title}</h1>
            {description && (
              <p className="mt-4 max-w-[52ch] text-muted md:text-[1.0625rem]">{description}</p>
            )}
            {children && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
            )}
          </div>

          <figure>
            <Photo
              src={image.src}
              alt={image.alt}
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-[3/2] md:aspect-[4/3] lg:aspect-[16/10]"
              imageClassName={image.imageClassName}
            />
            {caption && <figcaption className="type-caption mt-3 text-muted">{caption}</figcaption>}
          </figure>
        </div>
      </Container>
    </section>
  );
}
