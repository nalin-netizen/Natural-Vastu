import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { LinkButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Layout";
import { getPropertySegmentBySlug, listPropertySegments, listServices } from "@/data/static-site";

interface Props {
  params: Promise<{ slug: string }>;
}

const propertyTypes: Record<string, string> = {
  residential: "Residential",
  commercial: "Commercial",
  industrial: "Industrial",
  "plot-property": "Plot & Property",
};

export function generateStaticParams() {
  return listPropertySegments().map((segment) => ({ slug: segment.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const segment = getPropertySegmentBySlug((await params).slug);
  if (!segment) return { title: "Page not found" };
  return {
    title: segment.title,
    description: segment.summary,
    alternates: { canonical: `/spaces/${segment.slug}` },
  };
}

export default async function PropertySegmentPage({ params }: Props) {
  const segment = getPropertySegmentBySlug((await params).slug);
  if (!segment) notFound();

  const others = listPropertySegments().filter((item) => item.id !== segment.id);
  const bookHref = `/book-consultation?propertyType=${encodeURIComponent(propertyTypes[segment.slug] ?? "Other")}`;

  return (
    <>
      <EditorialHero
        eyebrow="Property Scope"
        title={segment.title}
        description={segment.summary}
        breadcrumbs={[{ label: "Expertise", href: "/services" }, { label: segment.title }]}
        image={{ src: segment.image_url, alt: segment.title }}
      >
        <LinkButton href={bookHref}>Book a Consultation</LinkButton>
      </EditorialHero>

      <Section tone="white" className="border-b border-line">
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <div className="border-t-2 border-teal pt-5">
            <p className="eyebrow text-teal">Evaluation Focus</p>
            <h2 className="type-sub mt-2">What we examine</h2>
            <p className="mt-3 max-w-[56ch] text-muted">{segment.requirements_overview}</p>
          </div>
          <div className="border-t-2 border-teal pt-5">
            <p className="eyebrow text-teal">Deliverables</p>
            <h2 className="type-sub mt-2">What the consultation includes</h2>
            <p className="mt-3 max-w-[56ch] text-muted">{segment.consultation_scope}</p>
          </div>
        </div>
      </Section>

      <Section tone="ivory">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-2 text-teal">Services</p>
            <h2 className="type-section">Relevant Vastu services</h2>
          </div>
          <ul className="border-t border-line lg:col-span-8">
            {listServices().map((service) => (
              <li key={service.id} className="border-b border-line">
                <Link
                  href={`/services/${service.slug}`}
                  className="group grid gap-x-8 gap-y-1 py-4 md:grid-cols-[2fr_3fr]"
                >
                  <span className="font-semibold transition-colors group-hover:text-teal">
                    {service.number_label} · {service.title}
                  </span>
                  <span className="type-small text-muted">{service.short_description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-muted">
          Also explore{" "}
          {others.map((item, index) => (
            <span key={item.id}>
              {index > 0 && (index === others.length - 1 ? " and " : ", ")}
              <Link
                href={`/spaces/${item.slug}`}
                className="font-medium text-ink underline decoration-field underline-offset-4 hover:text-teal"
              >
                {item.title}
              </Link>
            </span>
          ))}
          .
        </p>
      </Section>

      <ConsultationCta href={bookHref} />
    </>
  );
}
