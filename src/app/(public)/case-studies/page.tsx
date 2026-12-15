import type { Metadata } from "next";
import Link from "next/link";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import { listCaseStudies, listPropertySegments } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Case Studies | Natural Vastu",
  description:
    "Client-approved residential, commercial, and industrial Vastu consultation studies documented by Natural Vastu.",
  alternates: { canonical: "/case-studies" },
};

export default async function CaseStudiesPage() {
  const [caseStudies, segments] = await Promise.all([
    listCaseStudies(false),
    listPropertySegments(false),
  ]);

  return (
    <>
      <InternalHero
        eyebrow="Consultation case studies"
        title="How Natural Vastu approaches spaces"
        description="We publish property case studies only with explicit client permission. Where client studies are withheld for privacy, we share the scope we follow across property types."
        breadcrumbs={[{ label: "Case Studies" }]}
      />

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          {caseStudies.length === 0 ? (
            <div className="space-y-8">
              <div className="max-w-2xl">
                <h2 className="nv-h2 text-[#202422]">
                  Consultancy scope across property types
                </h2>
                <p className="nv-prose mt-3">
                  Client floor plans and property assessments are kept confidential.
                  Explore our assessment scope across residential, commercial,
                  industrial, and plot properties below, or book a consultation to
                  discuss your specific layout.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {segments.map((seg) => (
                  <Link
                    key={seg.id}
                    href={`/spaces/${seg.slug}`}
                    className="rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0] p-7 transition-colors hover:border-[#125D60]"
                  >
                    <h3 className="nv-h4 text-[#202422]">{seg.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#606762]">
                      {seg.consultation_scope}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.id}
                  href={`/case-studies/${cs.slug}`}
                  className="group rounded-[4px] border border-[#DDE2DF] bg-white p-6 transition-colors hover:border-[#125D60]"
                >
                  <p className="text-[12.5px] font-medium text-[#125D60]">
                    {cs.property_segment}
                  </p>
                  <h2 className="nv-h4 mt-1.5 text-[#202422] group-hover:text-[#125D60]">
                    {cs.title}
                  </h2>
                  {cs.location && (
                    <p className="mt-1 text-[13.5px] text-[#606762]">{cs.location}</p>
                  )}
                  <p className="mt-3 text-[15px] leading-relaxed text-[#606762]">
                    {cs.summary}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="border-b border-white/15">
        <ConsultationCtaBanner />
      </div>
    </>
  );
}
