import type { Metadata } from "next";
import Link from "next/link";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { TextLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { founderSpecializations, founderStatement } from "@/data/founder";
import { getWebsiteSettings, listServices } from "@/data/static-site";

export const metadata: Metadata = {
  title: "About Ajay Gaurh and the practice",
  description:
    "Natural Vastu is a founder-led Vastu and Astrology consultancy in Kanpur, guided by Ajay Gaurh (MCA), practising since 2005.",
  alternates: { canonical: "/about" },
};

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
    period: "8+ Years Teaching",
    title: "Mentoring offline and online students",
    detail:
      "Structured 12-module training developed using real floor plans, charts and site-analysis case studies.",
  },
  {
    period: "Kanpur & Across India",
    title: "Comprehensive residential, commercial and industrial consultancy",
    detail:
      "On-site visits and remote layout assessments serving families, offices, industrial units and plot developments.",
  },
];

export default function AboutPage() {
  const settings = getWebsiteSettings();
  const services = listServices();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: settings.founder_name,
          jobTitle: settings.founder_profession,
          description: `${settings.founder_qualification}. Practising since ${settings.journey_start_year}.`,
          worksFor: { "@type": "Organization", name: settings.company_name },
          knowsAbout: founderSpecializations,
        }}
      />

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
        <TextLink href="/about/ajay-gaurh">Read Ajay Gaurh&apos;s profile</TextLink>
      </EditorialHero>

      <Section tone="white" className="border-b border-line">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="border border-line bg-ivory p-3">
              <Photo
                src="/images/founder-ajay-gaurh.jpg"
                alt="Ajay Gaurh, founder of Natural Vastu"
                sizes="(min-width: 1024px) 440px, 100vw"
                className="aspect-[4/5]"
                imageClassName="object-[50%_15%]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-2">
            <p className="eyebrow text-teal">Meet the Founder</p>
            <h2 className="type-section mt-2">{settings.founder_name}</h2>
            <p className="mt-2 font-semibold text-teal">
              {settings.founder_qualification} · {settings.founder_profession}
            </p>
            <blockquote className="type-sub mt-6 border-l-2 border-teal pl-5 font-medium text-ink">
              &ldquo;{founderStatement}&rdquo;
            </blockquote>
            <div className="mt-6 max-w-[62ch] space-y-4 text-muted">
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
            <h3 className="mt-8 font-semibold text-ink">Disciplines practised</h3>
            <ul className="mt-3 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {founderSpecializations.map((item) => (
                <li key={item} className="type-small border-b border-line py-3 text-muted">
                  {item}
                </li>
              ))}
            </ul>
            <TextLink href="/about/ajay-gaurh" className="mt-7">
              Complete founder profile
            </TextLink>
          </div>
        </div>
      </Section>

      <Section tone="stone" className="border-b border-line">
        <SectionHeading
          eyebrow="Practice Milestones"
          title="An ongoing journey since 2005"
          description="Only verified milestones from the founder's consultancy and teaching work are listed here."
        />
        <ol className="grid gap-8 border-t border-line pt-8 md:grid-cols-3">
          {milestones.map((item) => (
            <li key={item.period} className="border-l-2 border-teal bg-white p-6">
              <p className="eyebrow text-teal">{item.period}</p>
              <h3 className="type-item mt-2">{item.title}</h3>
              <p className="type-small mt-2 text-muted">{item.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="ivory" className="border-b border-line">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-2 text-teal">Philosophy and Approach</p>
            <h2 className="type-section">How we work with a space</h2>
            <p className="mt-4 text-muted">
              Calm, realistic consultancy tailored to each building&apos;s structure and purpose.
            </p>
          </div>
          <dl className="border-t border-line lg:col-span-7">
            {principles.map((item) => (
              <div
                key={item.title}
                className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[2fr_3fr]"
              >
                <dt className="font-semibold text-ink">{item.title}</dt>
                <dd className="type-small text-muted">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14 grid gap-8 border-t border-line pt-12 md:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-teal">Vision</p>
            <h3 className="type-sub mt-2">Accessible, practical spatial guidance</h3>
            <p className="mt-3 max-w-[50ch] text-muted">
              To make practical and effective Vastu solutions accessible to everyone and help create
              balanced, comfortable, harmonious spaces.
            </p>
          </div>
          <div>
            <p className="eyebrow text-teal">Mission</p>
            <h3 className="type-sub mt-2">Personalized consultancy without unnecessary changes</h3>
            <p className="mt-3 max-w-[50ch] text-muted">
              To provide professional Vastu consultancy, thoughtful non-structural remedies, and
              curated products through personalized guidance.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white" className="border-b border-line">
        <SectionHeading
          eyebrow="Six Core Services"
          title="Areas of expertise"
          action={<TextLink href="/services">Compare all services</TextLink>}
        />
        <ol className="grid gap-x-10 border-t border-line md:grid-cols-2">
          {services.map((service) => (
            <li key={service.id} className="border-b border-line py-5">
              <Link href={`/services/${service.slug}`} className="group flex items-baseline gap-4">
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

      <Section tone="ivory">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Photo
              src="/images/course-vastu-study.jpg"
              alt="Architectural plan review and Vastu learning workbook"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[16/10] border border-line"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow mb-2 text-teal">Teaching and Mentorship</p>
            <h2 className="type-section">Passing on structured study</h2>
            <p className="mt-4 max-w-[58ch] text-muted">
              Ajay Gaurh has taught Vastu Shastra and Astrology for more than eight years, in person
              and online, using worked floor plans and horoscopes. The Vastu Professional Courses
              span 12 modules across Beginner, Advance and Professional tiers.
            </p>
            <TextLink href="/courses" className="mt-6">
              Explore learning and fees
            </TextLink>
          </div>
        </div>
      </Section>

      <ConsultationCta />
    </>
  );
}
