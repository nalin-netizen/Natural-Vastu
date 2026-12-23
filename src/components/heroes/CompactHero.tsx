import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/ui/Layout";

/** Text-only page header for listings, forms and utility pages. */
export function CompactHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
}) {
  return (
    <section data-tone="ivory" className="bg-ivory">
      <Container className="pt-5 pb-10 lg:pt-6 lg:pb-14">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-8 lg:mt-10">
          {eyebrow && <p className="eyebrow mb-3 text-teal">{eyebrow}</p>}
          <h1 className="type-page max-w-[24ch]">{title}</h1>
          {description && (
            <p className="mt-4 max-w-[60ch] text-muted md:text-[1.0625rem]">{description}</p>
          )}
        </div>
      </Container>
    </section>
  );
}
