import type { Metadata } from "next";
import Link from "next/link";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { TextLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { listCaseStudies, listPropertySegments } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Consultation Scope & Spatial Overview | Natural Vastu",
  description:
    "Natural Vastu publishes client case studies only with permission. Explore our consultation scope across residential, commercial, industrial and plot spaces.",
  path: "/case-studies",
  image: "/images/about-interior.jpg",
  imageAlt: "Residential space studied for daylight and circulation",
});

export default function CaseStudiesPage() {
  const studies = listCaseStudies();
  const segments = listPropertySegments();

  return (
    <>
      <EditorialHero
        eyebrow={studies.length ? "Case studies" : "Consultation scope"}
        title={studies.length ? "Published case studies" : "What we study in each kind of property"}
        description={
          studies.length
            ? "Client-approved spatial studies documented with permission."
            : "Client floor plans and property visits remain strictly confidential unless expressly permitted. Below is how each property category is evaluated."
        }
        breadcrumbs={[{ label: "Case studies" }]}
        image={{
          src: "/images/about-interior.jpg",
          alt: "Calm residential space used to illustrate daylight and spatial circulation",
        }}
        caption={
          studies.length
            ? "Verified consultation studies."
            : "Illustrative image, not a client project."
        }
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
          <SectionHeading
            title="Scope by property type"
            description="What Ajay Gaurh evaluates during an assessment."
          />
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-x-16 lg:gap-y-16">
            {segments.map((segment) => (
              <article
                key={segment.id}
                className="flex flex-col"
              >
                <Photo
                  src={segment.image_url}
                  alt={segment.title}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="aspect-[3/2]"
                />
                <h3 className="type-sub mt-5">
                  <Link href={`/spaces/${segment.slug}`} className="transition-colors hover:text-teal">
                    {segment.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-[60ch] flex-1 text-muted">{segment.consultation_scope}</p>
                <TextLink href={`/spaces/${segment.slug}`} className="mt-4 self-start">
                  {`Explore ${segment.title}`}
                </TextLink>
              </article>
            ))}
          </div>
        </Section>
      )}

      <ConsultationCta />
    </>
  );
}
