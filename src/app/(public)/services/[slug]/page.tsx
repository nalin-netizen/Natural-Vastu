import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { ProductList } from "@/components/shared/ProductList";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Layout";
import {
  getServiceBySlug,
  getWebsiteSettings,
  listArticles,
  listProducts,
  listServices,
} from "@/data/static-site";
import { SERVICE_DEEP_DETAILS } from "@/data/vastu-service-details";
import { contact } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { serviceSchema } from "@/lib/seo/structured-data";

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

      <EditorialHero
        eyebrow={`Service ${service.number_label}`}
        title={service.title}
        description={service.overview}
        breadcrumbs={[{ label: "Expertise", href: "/services" }, { label: service.title }]}
        image={{ src: service.image_url, alt: service.title }}
      >
        <LinkButton href={bookHref}>Book this service</LinkButton>
      </EditorialHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-12 lg:col-span-8">
            <section>
              <h2 className="type-sub">How this assessment is carried out</h2>
              <ol className="mt-6 border-t border-line">
                {detail.methodology.map((step, index) => (
                  <li key={step} className="flex gap-4 border-b border-line py-4">
                    <span className="w-6 shrink-0 font-semibold text-teal tabular-nums">
                      0{index + 1}
                    </span>
                    <span className="text-ink">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="type-sub">What clients receive</h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-muted marker:text-teal">
                {detail.whatToExpect.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="type-sub">Traditional Vastu concepts involved</h2>
              <div className="mt-6">
                <Accordion
                  name="principles"
                  items={detail.traditionalConcepts.map((concept) => ({
                    id: concept.title,
                    title: concept.title,
                    content: concept.detail,
                  }))}
                />
              </div>
            </section>

            {service.subcategories && (
              <section>
                <h2 className="type-sub">Focus areas included</h2>
                <ul className="mt-6 grid gap-x-12 border-t border-line sm:grid-cols-2">
                  {service.subcategories.map((item) => (
                    <li
                      key={item.id}
                      className="type-small border-b border-line py-3.5 font-medium"
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-base bg-ivory p-6 lg:sticky lg:top-28 lg:p-8">
              <h2 className="font-semibold">Intended for</h2>
              <p className="type-small mt-1.5 text-muted">{service.intended_audience}</p>

              <h2 className="mt-6 font-semibold">Helpful to prepare</h2>
              <ul className="type-small mt-2 list-disc space-y-1.5 pl-5 text-muted marker:text-teal">
                {detail.requiredInformation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h2 className="mt-6 font-semibold">Consultation charges</h2>
              <p className="type-small mt-1.5 text-muted">{detail.pricingNote}</p>

              <div className="mt-8 flex flex-col gap-3">
                <LinkButton href={bookHref}>Book {service.title}</LinkButton>
                <LinkButton href={contact.phoneHref} variant="secondary">
                  Call {settings.phone_primary}
                </LinkButton>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {service.slug === "vastu-products" ? (
        <Section tone="ivory">
          <SectionHeading title="Products supplied on enquiry" />
          <ProductList products={listProducts()} />
        </Section>
      ) : (
        <Section tone="ivory">
          <SectionHeading
            title="How a consultation progresses"
          />
          <ProcessSteps />
        </Section>
      )}

      <Section>
        <h2 className="type-sub">Other services</h2>
        <ul className="mt-6 grid border-t border-line lg:grid-cols-5 lg:gap-x-8">
          {others.map((item) => (
            <li key={item.id} className="max-lg:border-b max-lg:border-line">
              <Link
                href={`/services/${item.slug}`}
                className="group flex items-baseline gap-4 py-4 lg:block lg:pt-5 lg:pb-0"
              >
                <span className="type-caption text-muted tabular-nums">{item.number_label}</span>
                <span className="block font-semibold transition-colors group-hover:text-teal lg:mt-1">
                  {item.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="type-caption mt-10 max-w-[80ch] text-muted">
          Vastu Shastra and Astrology are traditional advisory disciplines. Consultations complement
          personal decision-making and do not replace architectural, structural, legal or medical
          advice.
        </p>

        <div className="mt-10 border-t border-line pt-8">
          <h3 className="type-item">Related reading and guidance</h3>
          <ul className="mt-4 grid gap-6 md:grid-cols-2">
            {relatedArticles.map((article) => (
              <li key={article.id} className="border-t border-line pt-4">
                <p className="eyebrow text-teal">{article.category_name}</p>
                <p className="mt-1 font-semibold text-ink">{article.title}</p>
                <TextLink href={`/insights/${article.slug}`} className="mt-3">
                  Read article
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ConsultationCta href={bookHref} />
    </>
  );
}
