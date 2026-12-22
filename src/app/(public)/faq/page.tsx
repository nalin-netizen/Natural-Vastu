import type { Metadata } from "next";
import { CompactHero } from "@/components/heroes/CompactHero";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Layout";
import { listFaqs } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about Vastu consultations, non-demolition remedies, charges, floor plans and Vastu products.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <CompactHero
        eyebrow="Client Information"
        title="Frequently asked questions"
        description="Straight answers about how consultations work, non-demolition approaches, charges and required floor plans."
        breadcrumbs={[{ label: "FAQs" }]}
      />
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:order-last lg:col-span-8">
            <FaqAccordion faqs={listFaqs()} />
          </div>
          <div className="lg:col-span-4">
            <div className="border border-line bg-ivory p-6">
              <p className="eyebrow text-teal">Direct Support</p>
              <h2 className="type-item mt-2">Have another question?</h2>
              <p className="type-small mt-2 text-muted">
                Reach out directly by phone, WhatsApp or email before scheduling.
              </p>
              <TextLink href="/contact" className="mt-5">
                Contact Natural Vastu
              </TextLink>
            </div>
          </div>
        </div>
      </Section>
      <ConsultationCta />
    </>
  );
}
