import type { Metadata } from "next";
import Link from "next/link";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { TextLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { listCaseStudies, listPropertySegments } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Consultation Scope & Inspiration",
  description:
    "Natural Vastu publishes client case studies only with permission. Explore our spatial scope across residential, commercial, industrial and plot properties.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  const studies = listCaseStudies();
  const segments = listPropertySegments();

  return (
    <>
      <EditorialHero
        eyebrow={studies.length ? "Case Studies" : "Spaces & Educational Scope"}
        title={studies.length ? "Published case studies" : "Spaces and consultation scope"}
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
            : "Architectural reference imagery shown for educational illustration, never presented as completed client homes."
        }
      />

      {studies.length > 0 ? (
        <Section tone="white">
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
        <Section tone="white">
          <SectionHeading
            eyebrow="Confidential Practice"
            title="Educational overview by property category"
            description="Select any property category to review what Ajay Gaurh evaluates during an assessment."
          />
          <div className="grid gap-8 md:grid-cols-2">
            {segments.map((segment) => (
              <article
                key={segment.id}
                className="flex flex-col border border-line bg-ivory p-6"
              >
                <Photo
                  src={segment.image_url}
                  alt={segment.title}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="aspect-[16/9] border border-line"
                />
                <h2 className="type-sub mt-5">
                  <Link href={`/spaces/${segment.slug}`} className="hover:text-teal">
                    {segment.title}
                  </Link>
                </h2>
                <p className="type-small mt-2 flex-1 text-muted">{segment.consultation_scope}</p>
                <TextLink href={`/spaces/${segment.slug}`} className="mt-5">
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
