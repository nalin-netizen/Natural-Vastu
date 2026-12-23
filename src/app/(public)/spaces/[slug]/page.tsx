import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Section, SplitSection } from "@/components/ui/Layout";
import {
  getPropertySegmentBySlug,
  listArticles,
  listPropertySegments,
  listServices,
} from "@/data/static-site";
import { toAbsoluteAssetUrl, toCanonicalUrl } from "@/lib/seo/canonical";
import { SEO_CONFIG } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

const SPACE_SEO: Record<string, { title: string; description: string }> = {
  residential: {
    title: "Residential Vastu Consultation for Homes | Natural Vastu",
    description:
      "Personalized Residential Vastu consultation in Kanpur and remotely for apartments, villas and family homes, prioritizing natural light and practical non-demolition adjustments.",
  },
  commercial: {
    title: "Commercial Vastu for Offices & Retail | Natural Vastu",
    description:
      "Commercial Vastu consultancy for offices, clinics, shops and showrooms focusing on entrance orientation, workspace flow and practical spatial alignment.",
  },
  industrial: {
    title: "Industrial Vastu for Factories & Plants | Natural Vastu",
    description:
      "Industrial Vastu assessment for manufacturing units, warehouses and logistics facilities examining machinery zones, heat placement and operational flow.",
  },
  "plot-property": {
    title: "Plot & Land Selection Vastu Review | Natural Vastu",
    description:
      "Pre-purchase Plot & Property Vastu evaluation assessing road alignment, compass orientation, plot geometry and daylight potential prior to design.",
  },
};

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
  const seo = SPACE_SEO[segment.slug];
  return buildPageMetadata({
    title: seo?.title ?? segment.title,
    description: seo?.description ?? segment.summary,
    path: `/spaces/${segment.slug}`,
    image: segment.image_url,
    imageAlt: segment.title,
  });
}

export default async function PropertySegmentPage({ params }: Props) {
  const segment = getPropertySegmentBySlug((await params).slug);
  if (!segment) notFound();

  const others = listPropertySegments().filter((item) => item.id !== segment.id);
  const articles = listArticles({ limit: 1 });
  const bookHref = `/book-consultation?propertyType=${encodeURIComponent(propertyTypes[segment.slug] ?? "Other")}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: segment.title,
          description: segment.consultation_scope,
          url: toCanonicalUrl(`/spaces/${segment.slug}`),
          image: toAbsoluteAssetUrl(segment.image_url),
          provider: { "@id": SEO_CONFIG.ids.organization },
        }}
      />
      <EditorialHero
        eyebrow="Property Scope"
        title={segment.title}
        description={segment.summary}
        breadcrumbs={[{ label: "Expertise", href: "/services" }, { label: segment.title }]}
        image={{ src: segment.image_url, alt: segment.title }}
      >
        <LinkButton href={bookHref}>Book a Consultation</LinkButton>
      </EditorialHero>

      <Section>
        <div className="grid gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
          <div className="md:pr-8 lg:pr-16">
            <h2 className="type-sub">What we examine</h2>
            <p className="mt-3 max-w-[56ch] text-muted">{segment.requirements_overview}</p>
          </div>
          <div className="md:pl-8 lg:pl-16">
            <h2 className="type-sub">What the consultation includes</h2>
            <p className="mt-3 max-w-[56ch] text-muted">{segment.consultation_scope}</p>
          </div>
        </div>
      </Section>

      <SplitSection
        tone="ivory"
        title="Relevant Vastu services"
        description="Any of these can be arranged for this type of property."
      >
        <ul className="border-t border-line">
          {listServices().map((service) => (
            <li key={service.id} className="border-b border-line">
              <Link
                href={`/services/${service.slug}`}
                className="group grid gap-x-8 gap-y-1 py-4 md:grid-cols-[2fr_3fr]"
              >
                <span className="flex items-baseline gap-4 font-semibold transition-colors group-hover:text-teal">
                  <span className="type-caption w-5 text-muted tabular-nums">
                    {service.number_label}
                  </span>
                  {service.title}
                </span>
                <span className="type-small text-muted max-md:pl-9">{service.short_description}</span>
              </Link>
            </li>
          ))}
        </ul>
        <nav aria-label="Other property types" className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
          {others.map((item) => (
            <TextLink key={item.id} href={`/spaces/${item.slug}`}>
              {item.title}
            </TextLink>
          ))}
          {articles[0] && (
            <TextLink href={`/insights/${articles[0].slug}`}>
              {articles[0].title}
            </TextLink>
          )}
        </nav>
      </SplitSection>

      <ConsultationCta href={bookHref} />
    </>
  );
}
