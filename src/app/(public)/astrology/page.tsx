import type { Metadata } from "next";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading, SplitSection } from "@/components/ui/Layout";
import { getWebsiteSettings } from "@/data/static-site";
import { toCanonicalUrl } from "@/lib/seo/canonical";
import { SEO_CONFIG } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqPageSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Vedic Astrology & Astro-Vastu Consultancy | Natural Vastu",
  description:
    "Personal Parashari, Bhrigu Nandi Nadi and Astro-Vastu chart consultations by Ajay Gaurh in Kanpur. Thoughtful manual reading with no automated reports.",
  path: "/astrology",
  image: "/images/course-vastu-study.jpg",
  imageAlt: "Astrology and Astro-Vastu study consultation with Ajay Gaurh",
});

const branches = [
  {
    code: "01",
    title: "Parashari Astrology",
    detail:
      "Classical birth-chart reading of planetary placements, houses, Dasha periods and transits.",
  },
  {
    code: "02",
    title: "Bhrigu Nandi Nadi (BNN)",
    detail:
      "Traditional Nadi framework reading planetary combinations, timing cycles and directional links.",
  },
  {
    code: "03",
    title: "Nakshatra Nadi",
    detail:
      "Constellation-level interpretation used alongside classical chart evaluation.",
  },
  {
    code: "04",
    title: "Astro-Vastu",
    detail:
      "Integrates personal chart observations with the spatial orientation and layout of your home or workplace.",
  },
];

const needed = [
  "Full date of birth",
  "Accurate time of birth (with AM/PM)",
  "City and state of birth",
  "Your main questions or focus areas",
  "A floor plan, if requesting combined Astro-Vastu guidance",
];

const astrologyFaqs = [
  {
    id: "astro-manual",
    title: "Are horoscope readings automated or reviewed manually?",
    content:
      "Every birth chart is studied personally by Ajay Gaurh. Natural Vastu does not send generic automated software reports.",
  },
  {
    id: "astro-vastu-link",
    title: "Can Astrology and Vastu be combined in one consultation?",
    content:
      "Yes. Through Astro-Vastu, observations from your chart are studied together with your home or office floor plan when requested.",
  },
  {
    id: "astro-fees",
    title: "How are consultation charges shared?",
    content:
      "Consultation charges depend on whether you seek standalone chart consultation or combined Astro-Vastu property guidance, and are confirmed after reviewing your enquiry.",
  },
];

const bookHref = `/book-consultation?service=${encodeURIComponent("Astrology Consultancy")}`;

export default function AstrologyPage() {
  const { founder_name } = getWebsiteSettings();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Vedic Astrology & Astro-Vastu Consultancy",
          description:
            "Personal horoscope reading covering Parashari Astrology, Bhrigu Nandi Nadi, Nakshatra Nadi and Astro-Vastu by Ajay Gaurh.",
          url: toCanonicalUrl("/astrology"),
          provider: { "@id": SEO_CONFIG.ids.organization },
        }}
      />
      <JsonLd data={faqPageSchema(astrologyFaqs, "/astrology")} />
      <EditorialHero
        eyebrow="Astrology Consultancy"
        title="Astrology, read personally."
        description={`Every birth chart is studied individually by ${founder_name}, combining classical Jyotish traditions with practical spatial Vastu where relevant.`}
        breadcrumbs={[{ label: "Expertise", href: "/services" }, { label: "Astrology" }]}
        image={{
          src: "/images/course-vastu-study.jpg",
          alt: "Consultation desk with classical Vastu and Jyotish reference study",
        }}
        caption="No automated horoscopes. Personal consultation in person or online."
      >
        <LinkButton href={bookHref}>Book an Astrology Consultation</LinkButton>
      </EditorialHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <h2 className="type-section">Disciplines we practise</h2>
            <dl className="mt-6 border-t border-line">
              {branches.map((branch) => (
                <div
                  key={branch.title}
                  className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[2fr_3fr]"
                >
                  <dt className="flex items-baseline gap-3 font-semibold text-ink">
                    <span className="type-caption w-6 text-muted tabular-nums">{branch.code}</span>
                    {branch.title}
                  </dt>
                  <dd className="type-small text-muted">{branch.detail}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <TextLink href="/about/ajay-gaurh">About {founder_name}</TextLink>
              <TextLink href="/courses">Explore Astrology & Nadi mentorship</TextLink>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-base bg-ivory p-6 lg:p-8">
              <h2 className="type-item">Information to share when booking</h2>
              <ul className="type-small mt-3 list-disc space-y-2 pl-5 text-muted marker:text-teal">
                {needed.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="type-caption mt-6 border-t border-line pt-5 text-muted">
                Astrology is a traditional advisory practice. It does not guarantee life outcomes or
                replace medical, legal, psychological or financial advice.
              </p>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="ivory">
        <SectionHeading title="Consultation process" />
        <ProcessSteps />
      </Section>

      <SplitSection title="Astrology questions">
        <Accordion name="astrology-faqs" items={astrologyFaqs} />
      </SplitSection>

      <ConsultationCta
        heading="Bring your questions for a thoughtful reading."
        description={`Speak with ${founder_name} in person or online about your birth chart.`}
        href={bookHref}
      />
    </>
  );
}
