import type { Metadata } from "next";
import Link from "next/link";
import { CompactHero } from "@/components/heroes/CompactHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading, SplitSection } from "@/components/ui/Layout";
import {
  EXPERTISE_AREAS,
  EXPERTISE_WHY_CHOOSE,
  PHOTO_GEMSTONE_STEPS,
  SEVEN_CHAKRAS,
} from "@/data/energy-vastu-expertise";
import { listPropertySegments } from "@/data/static-site";
import { toCanonicalUrl } from "@/lib/seo/canonical";
import { SEO_CONFIG } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Expertise | Vastu, Energy Scanning, Astrology & Chakras",
  description:
    "Explore Natural Vastu's 11 specialized expertise areas by Mr. Ajay Gaurh (M.C.A., Jyotishvid, Vastushastri): Vastu, Five-Step Advanced Energy Vastu, Body & Gemstone Scanning, Seven Chakras, Parashara, Nadi & Hastrekha.",
  path: "/expertise",
  image: "/images/antique-compass-dial.jpg",
  imageAlt: "Natural Vastu directional compass and consultancy expertise",
});

export default function ExpertisePage() {
  const segments = listPropertySegments();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${toCanonicalUrl("/expertise")}#webpage`,
          url: toCanonicalUrl("/expertise"),
          name: "Natural Vastu Expertise",
          description:
            "A complete approach bringing together traditional Vastu principles, Five-Step Advanced Energy Vastu, scanning assessment methods, Jyotish and personal guidance.",
          isPartOf: { "@id": SEO_CONFIG.ids.website },
          about: { "@id": SEO_CONFIG.ids.organization },
        }}
      />

      <CompactHero
        title="Our Expertise: Vastu, Energy Scanning, Jyotish & Aura Guidance."
        description="At Natural Vastu, Mr. Ajay Gaurh (M.C.A., Jyotishvid, Vastushastri) integrates classical Vastu Shastra, Five-Step Advanced Energy Vastu, specialised scanning methods, Parashara & Nadi Jyotish, and Hastrekha guidance."
        breadcrumbs={[{ label: "Our Expertise" }]}
      >
        <LinkButton href="/book-consultation">Book a Consultation</LinkButton>
        <LinkButton href="#expertise-index" variant="secondary">
          Explore 11 Expertise Areas
        </LinkButton>
      </CompactHero>

      <Section>
        <SectionHeading
          title="Four Advanced Energy Vastu Property Programs"
          description="Tailored Five-Step Energy Vastu and non-demolition Space Surgery for every category of space."
          action={<TextLink href="/services">Compare 6 core services</TextLink>}
        />
        <div className="grid border-y border-line max-md:divide-y max-md:divide-line md:grid-cols-2 lg:grid-cols-4 md:divide-x md:divide-line">
          {segments.map((segment, index) => (
            <div key={segment.id} className="flex flex-col py-6 md:px-6 md:first:pl-0 md:last:pr-0">
              <span className="type-caption text-brass-deep tabular-nums">0{index + 1}</span>
              <h2 className="type-item mt-2">{segment.title}</h2>
              <p className="type-small mt-2 flex-1 text-muted">{segment.summary}</p>
              <TextLink href={`/spaces/${segment.slug}`} className="mt-5 self-start">
                Explore {segment.short_title}
              </TextLink>
            </div>
          ))}
        </div>
      </Section>

      <Section id="expertise-index" tone="ivory">
        <SectionHeading
          title="Eleven Areas of Specialized Expertise"
          description="Structured assessment, personalized guidance and remedial options tailored to each property or individual consultation."
        />

        <nav aria-label="Jump to expertise area" className="mb-10 flex flex-wrap gap-2">
          {EXPERTISE_AREAS.map((area) => (
            <a
              key={area.slug}
              href={`#${area.slug}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-base border border-line bg-white px-3.5 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
            >
              <span className="type-caption text-brass-deep tabular-nums">{area.number}</span>
              <span>{area.title}</span>
            </a>
          ))}
        </nav>

        <ol className="space-y-8 border-t border-line pt-8">
          {EXPERTISE_AREAS.map((area) => (
            <li
              key={area.slug}
              id={area.slug}
              className="scroll-mt-24 border-b border-line pb-8 last:border-b-0 last:pb-0"
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <p className="eyebrow text-brass-deep tabular-nums">Expertise {area.number}</p>
                  <h2 className="type-sub mt-2">{area.title}</h2>
                  <p className="mt-2 font-medium text-teal">{area.subtitle}</p>
                  <p className="type-small mt-3 max-w-[52ch] text-muted">{area.description}</p>
                  {area.note && <p className="type-small mt-3 text-muted">{area.note}</p>}
                </div>

                <div className="lg:col-span-7">
                  <ul className="list-disc space-y-2 pl-5 text-muted marker:text-brass-deep">
                    {area.points.map((point) => (
                      <li key={point} className="type-small">
                        {point}
                      </li>
                    ))}
                  </ul>

                  {area.slug === "seven-chakras-healing-aura-scanner" && (
                    <div className="mt-6 rounded-base border border-line bg-white p-5">
                      <h3 className="text-sm font-semibold text-ink">The Seven Chakras Assessed</h3>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {SEVEN_CHAKRAS.map((chakra) => (
                          <li key={chakra} className="type-small text-muted">
                            {chakra}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {area.slug === "gemstone-selection-by-photo" && (
                    <p className="type-caption mt-4 text-muted">
                      How it works: {PHOTO_GEMSTONE_STEPS.length} structured remote steps without
                      visiting in person.
                    </p>
                  )}

                  {area.disclaimer && (
                    <p className="type-caption mt-5 border-l-2 border-brass pl-4 text-muted">
                      {area.disclaimer}
                    </p>
                  )}

                  <div className="mt-5">
                    <Link
                      href={`/book-consultation?service=${encodeURIComponent(area.title)}`}
                      className="text-sm font-semibold text-teal underline decoration-teal/35 underline-offset-4 hover:text-teal-deep"
                    >
                      Enquire about {area.title} →
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <SplitSection
        tone="sand"
        title="Why choose Natural Vastu?"
        description="One platform bringing together multiple dimensions of spatial Vastu, energy assessment and traditional Jyotish guidance."
      >
        <ul className="list-disc space-y-2.5 pl-5 text-muted marker:text-brass-deep">
          {EXPERTISE_WHY_CHOOSE.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="mt-8 border-t border-line pt-6">
          <p className="font-semibold text-ink">Consultation by Mr. Ajay Gaurh (M.C.A.)</p>
          <p className="type-small mt-1 text-muted">
            Jyotishvid | Vastushastri · Traditional Knowledge. Advanced Assessment. Personalised Guidance.
          </p>
          <div className="mt-5 flex flex-wrap gap-6">
            <TextLink href="/about/ajay-gaurh">Read founder profile</TextLink>
            <TextLink href="/services">View 6 core services</TextLink>
          </div>
        </div>
      </SplitSection>

      <ConsultationCta
        heading="Schedule your Vastu, Energy Scanning or Jyotish consultation."
        description="Speak with Mr. Ajay Gaurh for on-site assessments or remote consultations across India."
      />
    </>
  );
}
