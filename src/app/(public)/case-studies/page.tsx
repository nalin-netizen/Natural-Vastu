import type { Metadata } from "next";
import Link from "next/link";
import { CompactHero } from "@/components/heroes/CompactHero";
import { DirectionalPlan } from "@/components/illustrations/DirectionalPlan";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Layout";
import { DIRECTIONAL_PLANS } from "@/data/directional-plans";
import { listCaseStudies, listPropertySegments } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Consultation Scope & Spatial Overview | Natural Vastu",
  description:
    "Natural Vastu publishes client case studies only with permission. Explore our consultation scope across residential, commercial, industrial and plot spaces.",
  path: "/case-studies",
  image: "/images/vastu-directional-compass.jpg",
  imageAlt: "Open brass compass on weathered wood",
});

export default function CaseStudiesPage() {
  const studies = listCaseStudies();
  const segments = listPropertySegments();

  return (
    <>
      <CompactHero
        title={studies.length ? "Case studies" : "What we study in each kind of property"}
        description={
          studies.length
            ? "Consultations published with the client's permission."
            : "Client plans stay confidential, so no case studies are published yet. This is what a consultation covers."
        }
        breadcrumbs={[{ label: "Case studies" }]}
      />

      {studies.length > 0 ? (
        <Section>
          <ul className="border-t border-line">
            {studies.map((s) => (
              <li
                key={s.id}
                className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[2fr_3fr]"
              >
                <h2 className="type-sub">{s.title}</h2>
                <p className="max-w-[60ch] text-muted">{s.summary}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : (
        <Section>
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-x-16 lg:gap-y-16">
            {segments.map((segment) => (
              <article
                key={segment.id}
                className="flex flex-col"
              >
                {DIRECTIONAL_PLANS[segment.slug] && (
                  <DirectionalPlan
                    plan={DIRECTIONAL_PLANS[segment.slug]!}
                    open={segment.slug === "plot-property"}
                    className="w-full max-w-[460px]"
                  />
                )}
                <h2 className="type-sub mt-5">
                  <Link href={`/spaces/${segment.slug}`} className="transition-colors hover:text-teal">
                    {segment.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-[60ch] flex-1 text-muted">{segment.consultation_scope}</p>
                <TextLink href={`/spaces/${segment.slug}`} className="mt-4 self-start">
                  {`Explore ${segment.title}`}
                </TextLink>
              </article>
            ))}
          </div>
          <p className="type-caption mt-10 text-muted">Teaching diagrams, not client properties.</p>
        </Section>
      )}

      <ConsultationCta />
    </>
  );
}
