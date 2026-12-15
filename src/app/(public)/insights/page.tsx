import { Suspense } from "react";
import type { Metadata } from "next";
import { InsightsCatalogueClient } from "@/components/insights/InsightsCatalogueClient";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import { listArticleCategories, listArticles } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Vastu Insights & Articles | Natural Vastu",
  description:
    "Educational articles on residential Vastu, non-demolition remedies, directional colours, and consultation preparation by Ajay Gaurh.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const categories = listArticleCategories();
  const articles = listArticles();

  return (
    <>
      <InternalHero
        eyebrow="Insights and reading"
        title="Insights on Vastu and spaces"
        description="Clear educational reading on traditional Vastu Shastra principles, non-demolition approaches, and preparing for a property assessment."
        breadcrumbs={[{ label: "Insights" }]}
        imageUrl="/images/insight-residential.jpg"
        imageAlt="Warm sunlit residential architectural interior"
      />

      <section className="bg-white py-16 lg:py-22">
        <Suspense fallback={null}>
          <InsightsCatalogueClient categories={categories} articles={articles} />
        </Suspense>
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
