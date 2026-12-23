import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/ui/Layout";

/** Text-only page header for listings, forms and utility pages. */
export function CompactHero({
  title,
  description,
  breadcrumbs,
  children,
}: {
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  children?: React.ReactNode;
}) {
  return (
    <section data-tone="ivory" className="bg-ivory">
      <Container className="pt-5 pb-10 lg:pt-6 lg:pb-14">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-8 lg:mt-10">
          <h1 className="type-page max-w-[24ch]">{title}</h1>
          {description && (
            <p className="mt-4 max-w-[60ch] text-muted md:text-[1.0625rem]">{description}</p>
          )}
          {children && <div className="mt-6 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
