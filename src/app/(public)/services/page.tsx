import type { Metadata } from "next";
import Link from "next/link";
import { ImmersiveHero } from "@/components/heroes/ImmersiveHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { LinkButton, LinkCue, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading, SplitSection } from "@/components/ui/Layout";
import { listFaqs, listPropertySegments, listServices } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqPageSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Vastu Consultancy Services | Natural Vastu",
  description:
    "Explore Natural Vastu's consultation services in Kanpur, including Vastu visits, Vastu Dosh Nivaran, Energy Vastu, Colour Vastu and personalized remedies.",
  path: "/services",
  image: "/images/antique-compass-dial.jpg",
  imageAlt: "Antique compass dial marked with the eight directions",
});

const selectionGuide = [
  {
    situation: "Buying a plot, building new, or renovating",
    recommendation: "Vastu Visit",
    href: "/services/vastu-visit",
    note: "Directions, rooms and entrances can be considered before walls are fixed.",
  },
  {
    situation: "Completed apartment or rented workplace",
    recommendation: "Vastu Dosh Nivaran or Colour Vastu",
    href: "/services/vastu-dosh-nivaran",
    note: "Use of rooms, placement and colour, without structural change.",
  },
  {
    situation: "Complex plan, factory or fixed constraints",
    recommendation: "Advanced Remedies",
    href: "/services/advanced-remedies",
    note: "A closer individual reading where the obvious change is not possible.",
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
        title="Traditional knowledge. Personalized guidance."
        description="Six Vastu services for homes, workplaces, industry and land. Each begins with your floor plan and its true direction."
        breadcrumbs={[{ label: "Vastu Services" }]}
        image={{
          src: "/images/antique-compass-dial.jpg",
          alt: "Antique compass dial marked with the eight directions",
          imageClassName: "object-[50%_45%]",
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
          title="Six Vastu services"
          description="Open a service to see its method, what to prepare and what to expect."
        />
        <ol className="border-t border-line">
          {services.map((service) => (
            <li key={service.id} className="border-b border-line">
              <Link
                href={`/services/${service.slug}`}
                className="group grid gap-x-10 gap-y-5 py-7 md:grid-cols-12 md:items-center"
              >
                <ServiceVisual
                  slug={service.slug}
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="aspect-[4/3] md:order-last md:col-span-3 md:aspect-square"
                />
                <div className="flex items-baseline gap-5 md:col-span-4">
                  <span className="text-sm font-medium text-brass-deep tabular-nums">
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
            <strong className="font-semibold text-ink">Full Expertise Suite (11 Areas):</strong>{" "}
            Explore Five-Step Advanced Energy Vastu, Body & Gemstone Scanning, Seven Chakras Healing
            through Aura Scanner, Parashara & Nadi Astrology, and Hastrekha guidance.
          </p>
          <div className="flex shrink-0 flex-wrap gap-x-6 gap-y-2">
            <TextLink href="/expertise">Explore all 11 expertise areas</TextLink>
            <TextLink href="/astrology">Astrology Consultancy</TextLink>
          </div>
        </div>
      </Section>

      <Section tone="ivory">
        <SectionHeading
          title="Where to begin"
          description="If you are unsure, call us and describe your property."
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

        <h3 className="type-sub mt-12 mb-6 lg:mt-16">Four Advanced Energy Vastu property programs</h3>
        <ul className="grid gap-x-12 border-t border-line md:grid-cols-2 lg:gap-x-16">
          {listPropertySegments().map((segment) => (
            <li key={segment.id} className="border-b border-line py-5">
              <Link href={`/spaces/${segment.slug}`} className="group block">
                <h4 className="type-item transition-colors group-hover:text-teal">
                  Advanced {segment.title}
                </h4>
                <p className="type-small mt-1 max-w-[56ch] text-muted">{segment.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading
          title="How a consultation works"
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
