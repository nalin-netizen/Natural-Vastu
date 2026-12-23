import type { Metadata } from "next";
import Link from "next/link";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { VastuMandala } from "@/components/illustrations/VastuMandala";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading, SplitSection } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { founderStatement } from "@/data/founder";
import { getWebsiteSettings, listServices } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { aboutPageSchema, founderPersonSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "About Natural Vastu & Ajay Gaurh | Vastu Consultant",
  description:
    "Learn about Ajay Gaurh, founder of Natural Vastu in Kanpur, his journey since 2005, classical Vastu and Astrology study, and practical approach.",
  path: "/about",
  image: "/images/founder-ajay-gaurh.jpg",
  imageAlt: "Ajay Gaurh, founder of Natural Vastu in Kanpur",
});

const principles = [
  {
    title: "Measure before advising",
    detail:
      "Directions are established with a compass and marked on the floor plan before anything is suggested.",
  },
  {
    title: "Understand how people live and work",
    detail:
      "Daily routines, light and movement are read alongside the traditional directions.",
  },
  {
    title: "Prefer the smaller change",
    detail:
      "Use of rooms, placement and colour come before products or structural work.",
  },
];

const milestones = [
  {
    period: "2005",
    title: "Study begins",
    detail: "Ajay Gaurh takes up Astrology and Vastu.",
  },
  {
    period: "Since then",
    title: "A widening practice",
    detail: "Vedic, Advanced, Energy, Aroma and Industrial Vastu, with Parashari and Nadi astrology.",
  },
  {
    period: "8+ years",
    title: "Teaching",
    detail: "Offline and online classes, now a 12-module professional course.",
  },
];

export default function AboutPage() {
  const settings = getWebsiteSettings();
  const services = listServices();

  return (
    <>
      <JsonLd data={aboutPageSchema()} />
      <JsonLd data={founderPersonSchema()} />

      <EditorialHero
        title="Rooted in knowledge. Guided by experience."
        description="Natural Vastu is a Vastu Shastra and Astrology consultancy in Kanpur, founded and led by Ajay Gaurh."
        breadcrumbs={[{ label: "About" }]}
        image={{
          src: "/images/palm-leaf-manuscripts.jpg",
          alt: "Stacked palm-leaf manuscripts with inscribed writing",
        }}
        caption="Palm-leaf manuscripts, the traditional way of recording knowledge. Illustrative photograph."
      >
        <LinkButton href="/book-consultation">Book a Consultation</LinkButton>
        <LinkButton href="/about/ajay-gaurh" variant="secondary">
          Meet Ajay Gaurh
        </LinkButton>
      </EditorialHero>

      <Section>
        <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-16">
          <Photo
            src="/images/founder-ajay-gaurh.jpg"
            alt="Ajay Gaurh, founder of Natural Vastu"
            sizes="(min-width: 768px) 42vw, 100vw"
            className="aspect-[4/5] md:col-span-5"
            imageClassName="object-[50%_15%]"
          />

          <div className="md:col-span-7">
            <h2 className="type-section">{settings.founder_name}</h2>
            <p className="mt-2 text-teal">
              {settings.founder_profession} · {settings.founder_qualification}
            </p>
            <blockquote className="type-sub mt-6 max-w-[40ch] font-medium">
              &ldquo;{founderStatement}&rdquo;
            </blockquote>
            <p className="mt-6 max-w-[60ch] text-muted">
              Trained in computer applications, {settings.founder_name} works methodically: the
              directions are established first, the plan is studied against them, and only then is
              anything suggested.
            </p>
            <TextLink href="/about/ajay-gaurh" className="mt-6">
              Read the full founder profile
            </TextLink>
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <h2 className="type-section">A journey since 2005</h2>
        <ol className="mt-10 grid md:grid-cols-3">
          {milestones.map((item) => (
            <li
              key={item.title}
              className="relative border-l border-brass-deep/60 pb-8 pl-6 last:pb-0 md:border-t md:border-l-0 md:pt-8 md:pr-10 md:pb-0 md:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[6px] size-[11px] rotate-45 bg-brass-deep md:-top-[6px] md:left-0"
              />
              <p className="type-sub">{item.period}</p>
              <h3 className="mt-2 font-semibold">{item.title}</h3>
              <p className="mt-1 max-w-[40ch] text-muted">{item.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <SplitSection
        title="How we work with a space"
      >
        <dl className="border-t border-line">
          {principles.map((item) => (
            <div
              key={item.title}
              className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[2fr_3fr]"
            >
              <dt className="font-semibold">{item.title}</dt>
              <dd className="type-small text-muted">{item.detail}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="type-item">Our vision</h3>
            <p className="mt-2 text-muted">
              To make practical and effective Vastu solutions accessible to everyone and help create
              balanced, comfortable, harmonious spaces.
            </p>
          </div>
          <div>
            <h3 className="type-item">Our mission</h3>
            <p className="mt-2 text-muted">
              To provide professional Vastu consultancy, thoughtful non-structural remedies, and
              curated products through personalized guidance.
            </p>
          </div>
        </div>
      </SplitSection>

      <Section tone="ivory">
        <SectionHeading
          title="What we advise on"
          action={<TextLink href="/services">Compare all services</TextLink>}
        />
        <ol className="grid gap-x-12 border-t border-line md:grid-cols-2 lg:gap-x-16">
          {services.map((service) => (
            <li key={service.id} className="border-b border-line py-5">
              <Link href={`/services/${service.slug}`} className="group flex items-baseline gap-5">
                <span className="text-sm font-medium text-brass-deep tabular-nums">
                  {service.number_label}
                </span>
                <div>
                  <h3 className="type-item transition-colors group-hover:text-teal">
                    {service.title}
                  </h3>
                  <p className="type-small mt-1 text-muted">{service.short_description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-16">
          <VastuMandala className="w-full max-w-[480px] md:col-span-5" />
          <div className="md:col-span-7">
            <h2 className="type-section">Passing the knowledge on</h2>
            <p className="mt-4 max-w-[58ch] text-muted">
              Ajay Gaurh has taught Vastu Shastra and Astrology for more than eight years, in person
              and online. The Vastu Professional Courses cover 12 modules across Beginner, Advance
              and Professional levels.
            </p>
            <TextLink href="/courses" className="mt-6">
              See the courses
            </TextLink>
          </div>
        </div>
      </Section>

      <ConsultationCta />
    </>
  );
}
