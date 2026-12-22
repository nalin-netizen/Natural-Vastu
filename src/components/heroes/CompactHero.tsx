import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/ui/Layout";

/**
 * Type C Hero: Compact editorial header for article listings, contact, booking and utility pages.
 */
export function CompactHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  aside,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-vastu-grid border-b border-line bg-ivory">
      <Container className="pt-5 pb-10 lg:pt-7 lg:pb-14">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-6 grid items-end gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-12">
          <div className={aside ? "lg:col-span-8" : "lg:col-span-10"}>
            {eyebrow && <p className="eyebrow mb-3 text-teal">{eyebrow}</p>}
            <h1 className="type-page max-w-[20ch]">{title}</h1>
            {description && (
              <p className="mt-4 max-w-[56ch] text-base text-muted md:text-lg">{description}</p>
            )}
            {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
