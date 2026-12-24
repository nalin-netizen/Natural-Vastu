import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompactHero } from "@/components/heroes/CompactHero";
import { PlanReader } from "@/components/learning/PlanReader";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading, SplitSection } from "@/components/ui/Layout";
import {
  SPACE_ENERGY_VASTU,
  WHY_NATURAL_VASTU_FIVE_DIMENSIONS,
} from "@/data/energy-vastu-expertise";
import { SPACE_FAQS } from "@/data/space-faqs";
import {
  getPropertySegmentBySlug,
  listArticles,
  listPropertySegments,
  listServices,
} from "@/data/static-site";
import { toAbsoluteAssetUrl, toCanonicalUrl } from "@/lib/seo/canonical";
import { SEO_CONFIG } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqPageSchema } from "@/lib/seo/structured-data";

const SPACE_SEO: Record<string, { title: string; description: string }> = {
  residential: {
    title: "Advanced Residential Energy Vastu | Natural Vastu",
    description:
      "Transform your home with Natural Vastu's Five-Step Advanced Residential Energy Vastu, main gate scanning, underground energy detection and Space Surgery without demolition.",
  },
  commercial: {
    title: "Advanced Commercial & Business Energy Vastu | Natural Vastu",
    description:
      "Five-Step Commercial & Business Energy Vastu for offices, retail showrooms, hotels, hospitals and institutions with non-demolition Space Surgery.",
  },
  industrial: {
    title: "Advanced Industrial Energy Vastu | Natural Vastu",
    description:
      "Five-Step Industrial Energy Vastu technology for factories, plants and warehouses covering main gate scanning, underground energy mapping, machinery placement and Space Surgery.",
  },
  "plot-property": {
    title: "Plot & Land Energy Vastu Evaluation | Natural Vastu",
    description:
      "Pre-purchase Plot & Property Vastu assessment combining compass verification, plot geometry and underground negative energy investigation prior to design.",
  },
};

interface Props {
  params: Promise<{ slug: string }>;
}

const propertyTypes: Record<string, string> = {
  residential: "Residential",
  commercial: "Commercial",
  industrial: "Industrial",
  "plot-property": "Plot & Property",
};

export function generateStaticParams() {
  return listPropertySegments().map((segment) => ({ slug: segment.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const segment = getPropertySegmentBySlug((await params).slug);
  if (!segment) return { title: "Page not found" };
  const seo = SPACE_SEO[segment.slug];
  return buildPageMetadata({
    title: seo?.title ?? segment.title,
    description: seo?.description ?? segment.summary,
    path: `/spaces/${segment.slug}`,
    image: segment.image_url,
    imageAlt: segment.title,
  });
}

export default async function PropertySegmentPage({ params }: Props) {
  const segment = getPropertySegmentBySlug((await params).slug);
  if (!segment) notFound();

  const energyProfile = SPACE_ENERGY_VASTU[segment.slug];
  const others = listPropertySegments().filter((item) => item.id !== segment.id);
  const articles = listArticles({ limit: 1 });
  const faqs = SPACE_FAQS[segment.slug] ?? [];
  const bookHref = `/book-consultation?propertyType=${encodeURIComponent(propertyTypes[segment.slug] ?? "Other")}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: energyProfile?.eyebrow ?? segment.title,
          description: segment.consultation_scope,
          url: toCanonicalUrl(`/spaces/${segment.slug}`),
          image: toAbsoluteAssetUrl(segment.image_url),
          provider: { "@id": SEO_CONFIG.ids.organization },
        }}
      />
      <JsonLd data={faqPageSchema(faqs, `/spaces/${segment.slug}`)} />

      <CompactHero
        title={energyProfile?.eyebrow ?? segment.title}
        description={energyProfile?.headline ?? segment.summary}
        breadcrumbs={[{ label: "Vastu Services", href: "/services" }, { label: segment.title }]}
      >
        <LinkButton href={bookHref}>Book a Consultation</LinkButton>
        <LinkButton href="/expertise" variant="secondary">
          Explore All 11 Expertise Areas
        </LinkButton>
      </CompactHero>

      {energyProfile && (
        <Section>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-4 text-muted lg:col-span-7">
              {energyProfile.introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="font-medium text-ink">{energyProfile.closingHighlight}</p>
            </div>
            <div className="rounded-base border border-line bg-ivory p-6 lg:col-span-5">
              <h2 className="type-item">{energyProfile.whyHeading}</h2>
              <p className="type-small mt-2 text-muted">{energyProfile.whyIntro}</p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-brass-deep">
                {energyProfile.whyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-sm font-semibold text-teal">
                {energyProfile.whyQuote}
              </p>
            </div>
          </div>
        </Section>
      )}

      <Section tone="ivory">
        <SectionHeading
          title="What is studied, and where"
          description="Choose a line to inspect how functional zones relate to compass directions on a reference floor plan."
        />
        <PlanReader planId={segment.slug} />
      </Section>

      {energyProfile && (
        <Section>
          <SectionHeading
            title={energyProfile.fiveStepHeading}
            description={energyProfile.fiveStepIntro}
          />
          <ol className="space-y-8 border-t border-line pt-8">
            {energyProfile.fiveSteps.map((step) => (
              <li
                key={step.number}
                className="grid gap-6 border-b border-line pb-8 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-5">
                  <p className="eyebrow text-brass-deep tabular-nums">Step {step.number}</p>
                  <h3 className="type-sub mt-2">{step.title}</h3>
                  <p className="mt-1.5 font-medium text-teal">{step.subtitle}</p>
                  <p className="type-small mt-3 max-w-[52ch] text-muted">{step.description}</p>
                </div>
                <div className="lg:col-span-7">
                  <ul className="list-disc space-y-1.5 pl-5 text-muted marker:text-brass-deep">
                    {step.bullets.map((bullet) => (
                      <li key={bullet} className="type-small">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  {step.spaceSurgeryNote && (
                    <div className="mt-5 rounded-base border border-line bg-ivory p-4">
                      <p className="text-xs font-semibold tracking-wider text-teal uppercase">
                        Advanced Space Surgery — No Demolition Approach
                      </p>
                      <p className="type-small mt-1.5 text-muted">{step.spaceSurgeryNote}</p>
                    </div>
                  )}
                  <p className="type-small mt-4 font-medium text-ink">
                    <span className="text-teal">Objective:</span> {step.objective}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {energyProfile && (
        <Section tone="sand">
          <SectionHeading
            title={energyProfile.offeringsHeading}
            description={energyProfile.offeringsIntro}
          />
          {energyProfile.numberedServices && (
            <ol className="grid gap-x-8 gap-y-3 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-2">
              {energyProfile.numberedServices.map((item, idx) => (
                <li key={item} className="flex items-baseline gap-4 border-b border-line pb-3">
                  <span className="type-caption w-6 shrink-0 text-brass-deep tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium text-ink">{item}</span>
                </li>
              ))}
            </ol>
          )}

          {energyProfile.sectorCategories && (
            <div className="grid gap-8 border-t border-line pt-8 md:grid-cols-2 lg:grid-cols-3">
              {energyProfile.sectorCategories.map((cat) => (
                <div key={cat.title} className="rounded-base border border-line bg-white p-6">
                  <h3 className="type-item">{cat.title}</h3>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-brass-deep">
                    {cat.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {energyProfile.industriesServed && (
            <div className="mt-14 border-t border-line pt-12">
              <h3 className="type-sub">{energyProfile.industriesServed.heading}</h3>
              <p className="mt-2 max-w-[60ch] text-muted">{energyProfile.industriesServed.intro}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {energyProfile.industriesServed.items.map((industry) => (
                  <li key={industry} className="rounded-base border border-line bg-white px-4 py-3 text-sm font-medium text-ink">
                    {industry}
                  </li>
                ))}
              </ul>
              <p className="type-small mt-5 text-muted">{energyProfile.industriesServed.note}</p>
            </div>
          )}
        </Section>
      )}

      <Section>
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="type-sub">What makes Natural Vastu different?</h2>
            <p className="type-small mt-2 text-muted">
              Five integrated dimensions beyond conventional directional advice.
            </p>
            <dl className="mt-5 border-t border-line">
              {WHY_NATURAL_VASTU_FIVE_DIMENSIONS.map((dim) => (
                <div key={dim.number} className="border-b border-line py-4">
                  <dt className="flex items-baseline gap-3 font-semibold text-ink">
                    <span className="type-caption text-brass-deep tabular-nums">{dim.number}</span>
                    {dim.title}
                  </dt>
                  <dd className="type-small mt-1 pl-7 text-muted">{dim.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          {energyProfile && (
            <div>
              <h2 className="type-sub">{energyProfile.whoHeading}</h2>
              <ul className="mt-5 list-disc space-y-2.5 pl-5 text-muted marker:text-brass-deep">
                {energyProfile.whoPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {energyProfile.whoNote && (
                <p className="type-small mt-5 text-muted">{energyProfile.whoNote}</p>
              )}
              <div className="mt-8 rounded-base border border-line bg-ivory p-6">
                <p className="font-semibold text-ink">Natural Vastu — Mr. Ajay Gaurh</p>
                <p className="type-caption mt-1 text-teal">M.C.A. | Jyotishvid | Vastushastri</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted marker:text-brass-deep">
                  {energyProfile.ctaBullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <LinkButton href={bookHref} className="mt-6 w-full sm:w-auto">
                  Book Consultation
                </LinkButton>
              </div>
            </div>
          )}
        </div>
      </Section>

      {energyProfile && (
        <Section tone="ivory">
          <SectionHeading
            title={energyProfile.processHeading}
            description={energyProfile.processSubtitle}
          />
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {energyProfile.processStages.map((stage, index) => (
              <li key={stage.title} className="border-t-2 border-teal bg-white p-6">
                <span className="type-caption text-brass-deep tabular-nums">
                  Stage 0{index + 1}
                </span>
                <h3 className="type-item mt-2">{stage.title}</h3>
                <p className="type-small mt-2 text-muted">{stage.detail}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      <SplitSection
        title="Relevant Vastu services"
        description="Any of these can be arranged for this type of property."
      >
        <ul className="border-t border-line">
          {listServices().map((service) => (
            <li key={service.id} className="border-b border-line">
              <Link
                href={`/services/${service.slug}`}
                className="group grid gap-x-8 gap-y-1 py-4 md:grid-cols-[2fr_3fr]"
              >
                <span className="flex items-baseline gap-4 font-semibold transition-colors group-hover:text-teal">
                  <span className="type-caption w-5 text-brass-deep tabular-nums">
                    {service.number_label}
                  </span>
                  {service.title}
                </span>
                <span className="type-small text-muted max-md:pl-9">{service.short_description}</span>
              </Link>
            </li>
          ))}
        </ul>
        <nav aria-label="Other property types" className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
          {others.map((item) => (
            <TextLink key={item.id} href={`/spaces/${item.slug}`}>
              {item.title}
            </TextLink>
          ))}
          <TextLink href="/expertise">Our 11 Expertise Areas</TextLink>
          {articles[0] && (
            <TextLink href={`/insights/${articles[0].slug}`}>
              {articles[0].title}
            </TextLink>
          )}
        </nav>
      </SplitSection>

      <SplitSection tone="ivory" title={`${segment.title} questions`}>
        <Accordion name="space-faqs" items={faqs} />
      </SplitSection>

      <ConsultationCta
        heading={energyProfile?.ctaHeadline}
        description={
          energyProfile
            ? `${energyProfile.ctaTagline} ${energyProfile.brandFooterTagline}`
            : undefined
        }
        href={bookHref}
      />
    </>
  );
}
