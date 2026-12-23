import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";

/** Split page header: text beside one photograph or one original drawing. */
export function EditorialHero({
  title,
  description,
  breadcrumbs,
  image,
  visual,
  caption,
  children,
}: {
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  image?: { src: string; alt: string; imageClassName?: string };
  visual?: React.ReactNode;
  caption?: string;
  children?: React.ReactNode;
}) {
  return (
    <section data-tone="ivory" className="bg-ivory">
      <Container className="pt-5 pb-12 lg:pt-6 lg:pb-16">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-8 grid items-center gap-8 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-6 lg:col-span-7">
            <h1 className="type-page max-w-[18ch]">{title}</h1>
            {description && (
              <p className="mt-4 max-w-[52ch] text-muted md:text-[1.0625rem]">{description}</p>
            )}
            {children && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
            )}
          </div>

          <figure className="md:col-span-6 lg:col-span-5">
            {image ? (
              <Photo
                src={image.src}
                alt={image.alt}
                priority
                sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                className="aspect-[4/3] md:aspect-square"
                imageClassName={image.imageClassName}
              />
            ) : (
              visual
            )}
            {caption && <figcaption className="type-caption mt-3 max-w-[52ch] text-muted">{caption}</figcaption>}
          </figure>
        </div>
      </Container>
    </section>
  );
}
