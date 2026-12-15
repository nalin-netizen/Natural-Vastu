import type { Metadata } from "next";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { InternalHero } from "@/components/shared/InternalHero";
import { listFaqs } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Natural Vastu",
  description:
    "Answers to common questions about Vastu consultations, non-demolition remedies, residential and industrial assessments, and Vastu products.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const faqs = await listFaqs(false);

  return (
    <>
      <InternalHero
        eyebrow="Frequently asked questions"
        title="Clear answers on Vastu consultation."
        description="Helpful information on what to expect during a consultation, non-demolition remedy options, industrial visits, and product enquiries."
        breadcrumbs={[{ label: "FAQs" }]}
        imageUrl="/images/about-detail.jpg"
        imageAlt="Warm architectural interior joinery and calm natural materials"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="nv-container max-w-4xl">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
