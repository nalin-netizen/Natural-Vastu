import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceFeature } from "@/components/services/ServiceFeature";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Section, SplitSection } from "@/components/ui/Layout";
import {
  getServiceBySlug,
  getWebsiteSettings,
  listArticles,
  listServices,
} from "@/data/static-site";
import { SERVICE_DEEP_DETAILS } from "@/data/vastu-service-details";
import { contact } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqPageSchema, serviceSchema } from "@/lib/seo/structured-data";

const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  "vastu-visit": {
    title: "Vastu Home & Site Visit Consultation | Natural Vastu",
    description:
      "Book an on-site Vastu Visit in Kanpur and across India for residential, commercial or industrial properties with compass degree and floor-plan mapping.",
  },
  "vastu-dosh-nivaran": {
    title: "Vastu Dosh Nivaran & Non-Demolition Remedies | Natural Vastu",
    description:
      "Non-demolition Vastu Dosh Nivaran for completed homes, flats and workplaces. Personalized directional guidance without unnecessary structural changes.",
  },
  "vastu-products": {
    title: "Authentic Vastu Products & Placement Advice | Natural Vastu",
    description:
      "Explore Vastu yantras, brass pyramids and correction strips supplied on enquiry with floor-plan placement guidance from Natural Vastu in Kanpur.",
  },
  "energy-vastu": {
    title: "Energy Vastu Consultation & Spatial Balance | Natural Vastu",
    description:
      "Traditional Energy Vastu evaluation studying subtle zone alignment, directional balance and practical spatial adjustments for homes and workplaces.",
  },
  "colour-vastu": {
    title: "Colour Vastu Consultation & Wall Guidance | Natural Vastu",
    description:
      "Direction-aligned Colour Vastu consultation for residential interiors and offices, pairing traditional elemental palettes with practical interior use.",
  },
  "advanced-remedies": {
    title: "Advanced Vastu Remedies & Layout Guidance | Natural Vastu",
    description:
      "Individualized non-structural Vastu adjustments combining directional study, elemental balancing and traditional tools tailored to your floor plan.",
  },
};

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return listServices().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug((await params).slug);
  if (!service) return { title: "Service not found" };
  const seo = SERVICE_SEO[service.slug];
  return buildPageMetadata({
    title: seo?.title ?? service.title,
    description: seo?.description ?? service.overview,
    path: `/services/${service.slug}`,
    image: service.image_url,
    imageAlt: service.title,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = getServiceBySlug((await params).slug);
  const detail = service && SERVICE_DEEP_DETAILS[service.slug];
  if (!service || !detail) notFound();

  const settings = getWebsiteSettings();
  const others = listServices().filter((item) => item.id !== service.id);
  const relatedArticles = listArticles({ limit: 2 });
  const bookHref = `/book-consultation?service=${encodeURIComponent(service.title)}`;

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqPageSchema(detail.faqs, `/services/${service.slug}`)} />

      <EditorialHero
        title={service.title}
        description={service.overview}
        breadcrumbs={[{ label: "Vastu Services", href: "/services" }, { label: service.title }]}
        visual={
          <ServiceVisual slug={service.slug} priority className="aspect-[4/3] rounded-base md:aspect-square" />
        }
      >
        <LinkButton href={bookHref}>Book this service</LinkButton>
        <LinkButton href={contact.phoneHref} variant="secondary">
          Call {settings.phone_primary}
        </LinkButton>
      </EditorialHero>

      <Section>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="type-section max-w-[20ch]">How it is carried out</h2>
            <ol className="mt-8 border-t border-line">
              {detail.methodology.map((step, index) => (
                <li key={step} className="flex gap-5 border-b border-line py-5">
                  <span className="w-6 shrink-0 font-semibold text-brass-deep tabular-nums">{index + 1}</span>
                  <span className="max-w-[56ch]">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-5">
            <h2 className="type-sub">Who it is for</h2>
            <p className="mt-3 max-w-[52ch] text-muted">{service.intended_audience}</p>
            <h2 className="type-sub mt-10">What you can expect</h2>
            <ul className="mt-3 max-w-[52ch] list-disc space-y-2 pl-5 text-muted marker:text-brass">
              {detail.whatToExpect.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <ServiceFeature slug={service.slug} />

      <SplitSection
        title="In the tradition"
        description="Ideas from Vastu Shastra that this service draws on."
      >
        <dl className="border-t border-line">
          {detail.traditionalConcepts.map((concept) => (
            <div
              key={concept.title}
              className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[2fr_3fr]"
            >
              <dt className="font-semibold">{concept.title}</dt>
              <dd className="text-muted">{concept.detail}</dd>
            </div>
          ))}
        </dl>
        {service.subcategories && (
          <>
            <h3 className="type-item mt-10">Included areas</h3>
            <p className="mt-2 max-w-[70ch] text-muted">
              {service.subcategories.map((item) => item.title).join(", ")}.
            </p>
          </>
        )}
      </SplitSection>

      <Section tone="sand">
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="type-sub">Helpful to prepare</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-brass-deep">
              {detail.requiredInformation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-sub">Consultation charges</h2>
            <p className="mt-3 max-w-[52ch] text-muted">{detail.pricingNote}</p>
            <TextLink href={bookHref} className="mt-5">
              Request this consultation
            </TextLink>
          </div>
        </div>
      </Section>

      <SplitSection title="Questions about this service">
        <Accordion name="service-faqs" items={detail.faqs} />
      </SplitSection>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="Other services" className="lg:col-span-7">
            <h2 className="type-sub">Other services</h2>
            <ul className="mt-5 grid gap-x-10 border-t border-line sm:grid-cols-2">
              {others.map((item) => (
                <li key={item.id} className="border-b border-line">
                  <Link
                    href={`/services/${item.slug}`}
                    className="flex min-h-14 items-baseline gap-4 py-4 font-semibold transition-colors hover:text-teal"
                  >
                    <span className="type-caption font-medium text-brass-deep tabular-nums">
                      {item.number_label}
                    </span>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-5">
            <h2 className="type-sub">Related reading</h2>
            <ul className="mt-5 border-t border-line">
              {relatedArticles.map((article) => (
                <li key={article.id} className="border-b border-line">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="flex min-h-14 items-center py-4 font-semibold transition-colors hover:text-teal"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="type-caption mt-10 max-w-[80ch] text-muted">
          Vastu Shastra and Astrology are traditional advisory disciplines. Consultations complement
          personal decision-making and do not replace architectural, structural, legal or medical
          advice.
        </p>
      </Section>

      <ConsultationCta href={bookHref} />
    </>
  );
}
