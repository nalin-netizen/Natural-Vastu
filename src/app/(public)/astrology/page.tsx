import type { Metadata } from "next";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { JyotishChart } from "@/components/illustrations/JyotishChart";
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
  image: "/images/jantar-mantar-marble.jpg",
  imageAlt: "Marble scales of an astronomical instrument at Jantar Mantar, Jaipur",
});

const branches = [
  {
    title: "Parashari Astrology",
    detail:
      "Classical Janma Kundali reading of Lagna, planetary strengths, houses, Mahadasha/Antardasha and Gochar transits.",
  },
  {
    title: "Nadi & Bhrigu Nandi Nadi (BNN)",
    detail:
      "Traditional Nadi interpretation exploring life patterns, career, marriage, planetary combinations and karmic indications.",
  },
  {
    title: "Astro-Vastu",
    detail:
      "Integrates personal horoscope observations with property selection, construction planning and spatial Vastu guidance.",
  },
  {
    title: "Hastrekha Consultation & Remedies",
    detail:
      "Traditional palmistry study of major palm lines, mounts and hand shape, offered as guidance alongside traditional remedies.",
  },
  {
    title: "Gemstone Scanning & Selection by Photo",
    detail:
      "Scanning-based gemstone evaluation in person or remotely via photograph and personal birth details.",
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
        title="Astrology, read personally."
        description={`Every birth chart is studied individually by ${founder_name} in the Jyotish tradition, and alongside your floor plan where that helps.`}
        breadcrumbs={[{ label: "Vastu Services", href: "/services" }, { label: "Astrology" }]}
        image={{
          src: "/images/jantar-mantar-dial.jpg",
          alt: "Stone sundial at Jantar Mantar in Jaipur under a clear sky",
          imageClassName: "object-[50%_45%]",
        }}
        caption="A dial at Jantar Mantar, Jaipur, built to read the sky. Illustrative photograph."
      >
        <LinkButton href={bookHref}>Book an Astrology Consultation</LinkButton>
      </EditorialHero>

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-16">
          <figure className="mx-auto w-full max-w-[440px] md:col-span-5">
            <JyotishChart className="w-full" />
            <figcaption className="type-caption mt-3 text-muted">
              The North Indian birth chart: twelve houses, counted from the lagna. Shown blank.
            </figcaption>
          </figure>
          <div className="md:col-span-7">
            <h2 className="type-section">Traditions we read from</h2>
            <dl className="mt-6 border-t border-line">
              {branches.map((branch) => (
                <div
                  key={branch.title}
                  className="grid gap-x-8 gap-y-1 border-b border-line py-5 lg:grid-cols-[2fr_3fr]"
                >
                  <dt className="font-semibold">{branch.title}</dt>
                  <dd className="text-muted">{branch.detail}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <TextLink href="/expertise">Explore all 11 expertise areas</TextLink>
              <TextLink href="/about/ajay-gaurh">About {founder_name}</TextLink>
              <TextLink href="/courses/applied-astrology-and-nadi-mentorship">Study Astrology and Nadi</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-8 md:grid-cols-12 lg:gap-16">
          <h2 className="type-section md:col-span-5">What to have ready</h2>
          <div className="md:col-span-7">
            <ul className="list-disc space-y-2 pl-5 text-muted marker:text-brass-deep">
              {needed.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="type-small mt-6 max-w-[64ch] border-t border-line pt-5 text-muted">
              Astrology is a traditional advisory practice. It does not guarantee life outcomes or
              replace medical, legal, psychological or financial advice.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="ivory">
        <SectionHeading title="How a consultation works" />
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
