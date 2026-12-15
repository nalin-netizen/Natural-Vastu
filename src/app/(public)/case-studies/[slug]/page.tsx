import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import { getCaseStudyBySlug } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = await getCaseStudyBySlug(slug, false);
  if (!cs) return { title: "Case Study Not Found" };
  return {
    title: `${cs.title} | Natural Vastu Case Studies`,
    description: cs.summary,
    alternates: { canonical: `/case-studies/${cs.slug}` },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = await getCaseStudyBySlug(slug, false);
  if (!cs) {
    notFound();
  }

  return (
    <>
      <InternalHero
        eyebrow={cs.property_segment}
        title={cs.title}
        description={cs.summary}
        breadcrumbs={[
          { label: "Case Studies", href: "/case-studies" },
          { label: cs.title },
        ]}
        imageUrl={cs.cover_image_url}
        imageAlt={cs.title}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="nv-container max-w-4xl space-y-10">
          <div>
            <h2 className="nv-h3 text-[#202422]">Property context &amp; observations</h2>
            <p className="mt-3 text-[16.5px] leading-relaxed text-[#606762]">
              {cs.challenge}
            </p>
          </div>
          <div className="border-t border-[#DDE2DF] pt-8">
            <h2 className="nv-h3 text-[#202422]">Consultation approach</h2>
            <p className="mt-3 text-[16.5px] leading-relaxed text-[#606762]">
              {cs.consultation_approach}
            </p>
          </div>
          <div className="border-t border-[#DDE2DF] pt-8">
            <h2 className="nv-h3 text-[#202422]">Recommended guidance &amp; remedies</h2>
            <p className="mt-3 text-[16.5px] leading-relaxed text-[#606762]">
              {cs.remedies_applied}
            </p>
          </div>
        </div>
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
