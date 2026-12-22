import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { ProductList } from "@/components/shared/ProductList";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Layout";
import {
  getServiceBySlug,
  getWebsiteSettings,
  listProducts,
  listServices,
} from "@/data/static-site";
import { SERVICE_DEEP_DETAILS } from "@/data/vastu-service-details";
import { contact } from "@/lib/contact";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return listServices().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug((await params).slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.title,
    description: service.overview,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = getServiceBySlug((await params).slug);
  const detail = service && SERVICE_DEEP_DETAILS[service.slug];
  if (!service || !detail) notFound();

  const settings = getWebsiteSettings();
  const others = listServices().filter((item) => item.id !== service.id);
  const bookHref = `/book-consultation?service=${encodeURIComponent(service.title)}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.overview,
          provider: { "@type": "ProfessionalService", name: settings.company_name },
          areaServed: "India",
        }}
      />

      <EditorialHero
        eyebrow={`Service ${service.number_label}`}
        title={service.title}
        description={service.overview}
        breadcrumbs={[{ label: "Expertise", href: "/services" }, { label: service.title }]}
        image={{ src: service.image_url, alt: service.title }}
        caption={service.short_description}
      >
        <LinkButton href={bookHref}>Book this service</LinkButton>
        <LinkButton href={contact.phoneHref} variant="secondary">
          Call {settings.phone_primary}
        </LinkButton>
      </EditorialHero>

      <Section tone="white" className="border-b border-line">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-12 lg:col-span-8">
            <section>
              <p className="eyebrow mb-2 text-teal">Consultation Methodology</p>
              <h2 className="type-sub">How this assessment is carried out</h2>
              <ol className="mt-5 border-t border-line">
                {detail.methodology.map((step, index) => (
                  <li key={step} className="flex gap-5 border-b border-line py-4">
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
              <div className="mt-5">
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
                <ul className="type-small mt-4 grid gap-3 sm:grid-cols-2">
                  {service.subcategories.map((item) => (
                    <li
                      key={item.id}
                      className="border border-line bg-ivory px-4 py-3 font-medium text-ink"
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-line bg-ivory p-6 lg:sticky lg:top-28">
              <p className="eyebrow text-teal">Scope Summary</p>
              <h2 className="mt-4 font-semibold">Intended for</h2>
              <p className="type-small mt-1.5 text-muted">{service.intended_audience}</p>

              <h2 className="mt-6 font-semibold">Helpful to prepare</h2>
              <ul className="type-small mt-2 list-disc space-y-1.5 pl-5 text-muted marker:text-teal">
                {detail.requiredInformation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h2 className="mt-6 font-semibold">Consultation charges</h2>
              <p className="type-small mt-1.5 text-muted">{detail.pricingNote}</p>

              <div className="mt-7 flex flex-col gap-3">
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
        <Section tone="stone" className="border-b border-line">
          <SectionHeading title="Products supplied on enquiry" />
          <ProductList products={listProducts()} />
        </Section>
      ) : (
        <Section tone="stone" className="border-b border-line">
          <SectionHeading
            eyebrow="Standard Process"
            title="How a consultation progresses"
          />
          <ProcessSteps />
        </Section>
      )}

      <Section tone="ivory" className="lg:py-16">
        <h2 className="type-sub">Explore other Natural Vastu services</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((item) => (
            <li key={item.id}>
              <Link
                href={`/services/${item.slug}`}
                className="flex items-center justify-between border border-line bg-white px-5 py-4 text-sm font-semibold transition-colors hover:border-teal hover:text-teal"
              >
                <span>
                  <span className="mr-2 text-muted tabular-nums">{item.number_label}</span>
                  {item.title}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="type-caption mt-8 max-w-[80ch] text-muted">
          Vastu Shastra and Astrology are traditional advisory disciplines. Consultations complement
          personal decision-making and do not replace architectural, structural, legal or medical
          advice.
        </p>
      </Section>

      <ConsultationCta href={bookHref} />
    </>
  );
}
