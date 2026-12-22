import type { Metadata } from "next";
import Link from "next/link";
import { ImmersiveHero } from "@/components/heroes/ImmersiveHero";
import { ServiceIndex } from "@/components/home/ServiceIndex";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { listFaqs, listPropertySegments, listServices } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Vastu and Astrology services",
  description:
    "Vastu Visit, Vastu Dosh Nivaran, Vastu Products, Energy Vastu, Colour Vastu, Advanced Remedies and Astrology consultation from Natural Vastu, Kanpur.",
  alternates: { canonical: "/services" },
};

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
  const services = listServices();

  return (
    <>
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

      <Section tone="white" className="border-b border-line">
        <SectionHeading
          eyebrow="Interactive Directory"
          title="Explore the six services"
          description="Select any service below for an overview, or open its full methodology page."
        />
        <ServiceIndex services={services} />
      </Section>

      <Section tone="ivory" className="border-b border-line">
        <SectionHeading
          eyebrow="Service Catalogue"
          title="Detailed overview of each practice area"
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
                  className="aspect-[16/9] border border-line md:order-last md:col-span-3 md:aspect-[4/3]"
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
                  <span className="mt-3 inline-block text-sm font-semibold text-teal underline decoration-teal/35 underline-offset-[6px] group-hover:decoration-current">
                    Read {service.title} methodology
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-4 border border-line bg-white p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-teal">Combined Advisory</p>
            <p className="mt-1 text-base text-muted">
              <strong className="font-semibold text-ink">Astrology Consultancy</strong> is available
              as an independent chart reading or alongside your property Vastu review.
            </p>
          </div>
          <TextLink href="/astrology">Explore Astrology</TextLink>
        </div>
      </Section>

      <Section tone="stone" className="border-b border-line">
        <SectionHeading
          eyebrow="Choosing a Service"
          title="How to decide where to start"
          description="If you are unsure which service fits your building, we help clarify scope on a brief initial call."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {selectionGuide.map((item) => (
            <div key={item.situation} className="flex flex-col border border-line bg-white p-6">
              <p className="eyebrow text-muted">Situation</p>
              <h3 className="type-item mt-2">{item.situation}</h3>
              <p className="type-small mt-3 flex-1 text-muted">{item.note}</p>
              <TextLink href={item.href} className="mt-5">
                Start with {item.recommendation}
              </TextLink>
            </div>
          ))}
        </div>

        <h3 className="type-sub mt-14 mb-5">Consultations by property type</h3>
        <ul className="grid gap-x-12 border-t border-line md:grid-cols-2">
          {listPropertySegments().map((segment) => (
            <li key={segment.id} className="border-b border-line py-5">
              <h4 className="type-item">
                <Link href={`/spaces/${segment.slug}`} className="hover:text-teal">
                  {segment.title}
                </Link>
              </h4>
              <p className="type-small mt-1.5 max-w-[52ch] text-muted">{segment.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" className="border-b border-line">
        <SectionHeading
          eyebrow="Workflow"
          title="How a consultation progresses"
          action={<LinkButton href="/book-consultation" variant="secondary">Schedule Review</LinkButton>}
        />
        <ProcessSteps />
      </Section>

      <Section tone="ivory">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-2 text-teal">Questions</p>
            <h2 className="type-section">Common questions</h2>
            <TextLink href="/faq" className="mt-5">
              View all FAQs
            </TextLink>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion faqs={faqs.slice(0, 5)} />
          </div>
        </div>
      </Section>

      <ConsultationCta />
    </>
  );
}
