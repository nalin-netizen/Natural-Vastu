import type { Metadata } from "next";
import { CompactHero } from "@/components/heroes/CompactHero";
import { InsightsCatalogueClient } from "@/components/insights/InsightsCatalogueClient";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Layout";
import { listArticleCategories, listArticles } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Vastu Insights & Educational Guides | Natural Vastu",
  description:
    "Read plain-spoken guides by Ajay Gaurh on residential Vastu, non-demolition remedies, directional principles and preparing for a Vastu consultation.",
  path: "/insights",
  image: "/images/hero-indian-home.jpg",
  imageAlt: "Educational guides on residential Vastu and directional principles",
});

export default function InsightsPage() {
  const articles = listArticles();
  const categories = listArticleCategories();

  return (
    <>
      <CompactHero
        eyebrow="Insights"
        title="Perspectives on spaces and balanced living."
        description="Plain-spoken writing by Ajay Gaurh on traditional Vastu concepts, non-demolition remedies and preparing for a consultation."
        breadcrumbs={[{ label: "Insights" }]}
      />
      <Section>
        <InsightsCatalogueClient articles={articles} categories={categories} />
      </Section>
      <Section tone="ivory">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
          <div>
            <h2 className="type-sub">Study the eight directions and Panch Tatva</h2>
            <p className="mt-2 max-w-[60ch] text-muted">
              Try the interactive compass grid and elements overview in the Learning section.
            </p>
          </div>
          <TextLink href="/courses#basics" className="shrink-0">
            Open Vastu basics
          </TextLink>
        </div>
      </Section>
      <ConsultationCta />
    </>
  );
}
