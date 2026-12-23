import type { Metadata } from "next";
import Link from "next/link";
import { ImmersiveHero } from "@/components/heroes/ImmersiveHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { LinkButton, LinkCue, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading, SplitSection } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { listFaqs, listPropertySegments, listServices } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqPageSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Vastu Consultancy Services | Natural Vastu",
  description:
    "Explore Natural Vastu's consultation services in Kanpur, including Vastu visits, Vastu Dosh Nivaran, Energy Vastu, Colour Vastu and personalized remedies.",
  path: "/services",
  image: "/images/service-vastu-visit.jpg",
  imageAlt: "Architectural floor plan, brass compass and Vastu consultation tools",
});

const selectionGuide = [
  {
    situation: "Buying a plot, building new, or renovating",
    recommendation: "Vastu Visit",
    href: "/services/vastu-visit",
    note: "Verify compass bearings, functional layout and entry zoning before walls are set.",
  },
  {
    situation: "Completed apartment or rented workplace",
    recommendation: "Vastu Dosh Nivaran or Colour Vastu",
    href: "/services/vastu-dosh-nivaran",
    note: "Focus on non-structural placement, directional strips and tonal alignment.",
  },
  {
    situation: "Detailed subtle assessment or industrial factory",
    recommendation: "Energy Vastu or Advanced Remedies",
    href: "/services/energy-vastu",
    note: "Individualized evaluation of zone energy, geopathic stress factors and remedies.",
  },
];

export default function ServicesIndexPage() {
  const faqs = listFaqs();
  const visibleFaqs = faqs.slice(0, 5);
  const services = listServices();

  return (
    <>
      <JsonLd data={faqPageSchema(visibleFaqs, "/services")} />
      <ImmersiveHero
        eyebrow="Natural Vastu Services"
        title="Thoughtful guidance for every space."
        description="Six structured Vastu consultancy services tailored to residential homes, commercial workplaces, industrial sites and plots."
        breadcrumbs={[{ label: "Expertise" }]}
        image={{
          src: "/images/service-vastu-visit.jpg",
          alt: "Architectural plan, compass and scale study on a consultation desk",
          imageClassName: "object-[75%_50%]",
        }}
      >
        <LinkButton href="/book-consultation" variant="inverse">
          Book a Consultation
        </LinkButton>
        <LinkButton href="/astrology" variant="inverse-outline">
          Astrology Consultancy
        </LinkButton>
      </ImmersiveHero>

      <Section>
        <SectionHeading
          title="Six areas of practice"
          description="Open a service for its method, what to prepare and what you receive."
        />
        <ol className="border-t border-line">
          {services.map((service) => (
            <li key={service.id} className="border-b border-line">
              <Link
                href={`/services/${service.slug}`}
                className="group grid gap-x-10 gap-y-5 py-7 md:grid-cols-12 md:items-center"
              >
                <Photo
                  src={service.image_url}
                  alt={service.title}
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="aspect-[3/2] md:order-last md:col-span-3 md:aspect-[4/3]"
                />
                <div className="flex items-baseline gap-5 md:col-span-4">
                  <span className="text-sm font-medium text-muted tabular-nums">
                    {service.number_label}
                  </span>
                  <h3 className="type-sub transition-colors group-hover:text-teal">
                    {service.title}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="type-small max-w-[56ch] text-muted">{service.overview}</p>
                  <LinkCue className="mt-4">{`Explore ${service.title}`}</LinkCue>
                </div>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-12">
          <p className="max-w-[72ch] text-balance text-muted">
            <strong className="font-semibold text-ink">Astrology Consultancy</strong> is available as
            an independent chart reading or alongside your property Vastu review.
          </p>
          <TextLink href="/astrology" className="shrink-0">
            Explore Astrology
          </TextLink>
        </div>
      </Section>

      <Section tone="ivory">
        <SectionHeading
          title="How to decide where to start"
          description="If you are unsure which service fits your building, we help clarify scope on a brief initial call."
        />
        <div className="grid border-y border-line max-md:divide-y max-md:divide-line md:grid-cols-3 md:divide-x md:divide-line">
          {selectionGuide.map((item) => (
            <div
              key={item.situation}
              className="flex flex-col py-6 md:px-6 md:py-8 md:first:pl-0 md:last:pr-0 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <h3 className="type-item">{item.situation}</h3>
              <p className="type-small mt-2 flex-1 text-muted">{item.note}</p>
              <TextLink href={item.href} className="mt-5 self-start">
                Start with {item.recommendation}
              </TextLink>
            </div>
          ))}
        </div>

        <h3 className="type-sub mt-12 mb-6 lg:mt-16">Consultations by property type</h3>
        <ul className="grid gap-x-12 border-t border-line md:grid-cols-2 lg:gap-x-16">
          {listPropertySegments().map((segment) => (
            <li key={segment.id} className="border-b border-line py-5">
              <Link href={`/spaces/${segment.slug}`} className="group block">
                <h4 className="type-item transition-colors group-hover:text-teal">{segment.title}</h4>
                <p className="type-small mt-1 max-w-[56ch] text-muted">{segment.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading
          title="How a consultation progresses"
        />
        <ProcessSteps />
      </Section>

      <SplitSection
        tone="ivory"
        title="Common questions"
        action={<TextLink href="/faq">View all FAQs</TextLink>}
      >
        <FaqAccordion faqs={visibleFaqs} />
      </SplitSection>

      <ConsultationCta />
    </>
  );
}
