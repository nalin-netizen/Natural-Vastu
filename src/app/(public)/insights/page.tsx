import type { Metadata } from "next";
import { CompactHero } from "@/components/heroes/CompactHero";
import { InsightsCatalogueClient } from "@/components/insights/InsightsCatalogueClient";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { Section } from "@/components/ui/Layout";
import { listArticleCategories, listArticles } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Short articles by Ajay Gaurh on residential Vastu, non-demolition remedies and what to expect from a consultation.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const articles = listArticles();
  const categories = listArticleCategories();

  return (
    <>
      <CompactHero
        eyebrow="Editorial Journal"
        title="Perspectives on spaces and balanced living."
        description="Plain-spoken writing by Ajay Gaurh on traditional Vastu concepts, non-demolition remedies and preparing for a consultation."
        breadcrumbs={[{ label: "Insights" }]}
      />
      <Section tone="white">
        <InsightsCatalogueClient articles={articles} categories={categories} />
      </Section>
      <ConsultationCta />
    </>
  );
}
