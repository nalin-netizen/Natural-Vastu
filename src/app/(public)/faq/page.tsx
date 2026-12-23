import type { Metadata } from "next";
import { CompactHero } from "@/components/heroes/CompactHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { TextLink } from "@/components/ui/Button";
import { SplitSection } from "@/components/ui/Layout";
import { listFaqs } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqPageSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Vastu Consultation FAQs & Remedies | Natural Vastu",
  description:
    "Answers about Vastu home visits, non-demolition remedies, consultation charges, floor-plan requirements and Vastu products at Natural Vastu Kanpur.",
  path: "/faq",
});

export default function FaqPage() {
  const faqs = listFaqs();

  return (
    <>
      <JsonLd data={faqPageSchema(faqs, "/faq")} />
      <CompactHero
        title="Frequently asked questions"
        description="Straight answers about how consultations work, non-demolition approaches, charges and required floor plans."
        breadcrumbs={[{ label: "FAQs" }]}
      />
      <SplitSection
        title="Have another question?"
        description="Reach out by phone, WhatsApp or email before scheduling."
        action={<TextLink href="/contact">Contact Natural Vastu</TextLink>}
      >
        <FaqAccordion faqs={faqs} />
      </SplitSection>
      <ConsultationCta />
    </>
  );
}
