import type { Metadata } from "next";
import Link from "next/link";
import { EditorialHero } from "@/components/heroes/EditorialHero";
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
      "True directional degrees are verified with a compass and plotted on the floor plan before any consultation guidance is formed.",
  },
  {
    title: "Study how occupants live and work",
    detail:
      "Natural light, circulation, room usage and work routines are read alongside classical directional zones.",
  },
  {
    title: "Favour practical, non-demolition remedies",
    detail:
      "Activity placement, colour balance and functional adjustments come before structural changes or corrective items.",
  },
];

const milestones = [
  {
    period: "Since 2005",
    title: "Beginning in Astrology and Vastu",
    detail:
      "Ajay Gaurh began an enduring study and practice spanning Vedic Vastu, Energy Vastu and classical Jyotish traditions.",
  },
  {
    period: "8+ years teaching",
    title: "Mentoring offline and online students",
    detail:
      "Structured 12-module training developed using real floor plans, charts and site-analysis case studies.",
  },
  {
    period: "Kanpur and across India",
    title: "Homes, workplaces and industry",
    detail:
      "On-site visits and remote layout assessments serving families, offices, industrial units and plot developments.",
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
        eyebrow="About Natural Vastu"
        title="Rooted in knowledge. Guided by experience."
        description="A founder-led Vastu Shastra and Astrology consultancy in Kanpur, working across residential, commercial, industrial and land layouts."
        breadcrumbs={[{ label: "About" }]}
        image={{
          src: "/images/about-interior.jpg",
          alt: "Balanced living space arranged for natural light and clear circulation",
        }}
        caption="Practical Vastu begins with orientation, daylight and how a space is lived in."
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
            <div className="mt-6 max-w-[60ch] space-y-4 text-muted">
              <p>
                Coming from a computer engineering background, {settings.founder_name} applies
                analytical structure to traditional Vastu Shastra and Astrology. Every property is
                assessed carefully against true compass alignment rather than guesswork.
              </p>
              <p>
                His work includes completed homes, plots prior to construction, commercial offices
                and factories, alongside structured mentoring for practitioners.
              </p>
            </div>
            <TextLink href="/about/ajay-gaurh" className="mt-6">
              Read the full founder profile
            </TextLink>
          </div>
        </div>
      </Section>

      <Section tone="ivory">
        <SectionHeading title="An ongoing journey since 2005" />
        <ol className="grid md:grid-cols-3">
          {milestones.map((item) => (
            <li
              key={item.period}
              className="relative border-l border-field/60 pb-8 pl-6 last:pb-0 md:border-t md:border-l-0 md:pt-7 md:pr-10 md:pb-0 md:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[5px] size-[9px] rounded-full bg-teal md:-top-[5px] md:left-0"
              />
              <p className="text-sm font-semibold text-teal">{item.period}</p>
              <h3 className="type-item mt-1">{item.title}</h3>
              <p className="type-small mt-2 max-w-[44ch] text-muted">{item.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <SplitSection
        title="How we work with a space"
        description="Calm, realistic consultancy shaped by each building's structure and purpose."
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
          title="Areas of expertise"
          action={<TextLink href="/services">Compare all services</TextLink>}
        />
        <ol className="grid gap-x-12 border-t border-line md:grid-cols-2 lg:gap-x-16">
          {services.map((service) => (
            <li key={service.id} className="border-b border-line py-5">
              <Link href={`/services/${service.slug}`} className="group flex items-baseline gap-5">
                <span className="text-sm font-medium text-muted tabular-nums">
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
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <Photo
            src="/images/course-vastu-study.jpg"
            alt="Study table with an architectural model, drawings and dividers"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[3/2]"
          />
          <div>
            <h2 className="type-section">Passing on structured study</h2>
            <p className="mt-4 max-w-[58ch] text-muted">
              Ajay Gaurh has taught Vastu Shastra and Astrology for more than eight years, in person
              and online, using worked floor plans and horoscopes. The Vastu Professional Courses
              span 12 modules across Beginner, Advance and Professional levels.
            </p>
            <TextLink href="/courses" className="mt-6">
              Explore courses and fees
            </TextLink>
          </div>
        </div>
      </Section>

      <ConsultationCta />
    </>
  );
}
