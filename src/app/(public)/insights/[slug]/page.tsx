import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightsShareActions } from "@/components/insights/InsightsShareActions";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { TextLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { getArticleBySlug, listArticles } from "@/data/static-site";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return listArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticleBySlug((await params).slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: [article.cover_image_url],
    },
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const article = getArticleBySlug((await params).slug);
  if (!article) notFound();

  const related = listArticles().filter((item) => item.id !== article.id).slice(0, 2);
  const paragraphs = article.content.split(/\n\s*\n/).filter(Boolean);
  const published = article.published_at
    ? new Date(article.published_at).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : null;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          author: { "@type": "Person", name: article.author_name },
          publisher: { "@type": "Organization", name: "Natural Vastu" },
          datePublished: article.published_at || article.created_at,
        }}
      />

      <article className="bg-white">
        <div className="border-b border-line bg-ivory">
          <Container className="pt-5 pb-10 lg:pt-7 lg:pb-14">
            <Breadcrumbs items={[{ label: "Insights", href: "/insights" }, { label: article.title }]} />
            <div className="mx-auto mt-8 max-w-[740px] lg:mt-10">
              <p className="eyebrow text-teal">{article.category_name}</p>
              <h1 className="type-page mt-2">{article.title}</h1>
              <p className="mt-4 text-lg text-muted">{article.excerpt}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <p className="type-caption text-muted">
                  Written by <strong className="font-semibold text-ink">{article.author_name}</strong>
                  {published && (
                    <>
                      {" "}· <time dateTime={article.published_at ?? undefined}>{published}</time>
                    </>
                  )}
                  {" "}· {article.reading_time_minutes} min read
                </p>
                <InsightsShareActions title={article.title} />
              </div>
            </div>
          </Container>
        </div>

        <Container className="py-10 lg:py-14">
          <Photo
            src={article.cover_image_url}
            alt={article.title}
            priority
            sizes="(min-width: 1024px) 920px, 100vw"
            className="mx-auto aspect-[16/9] max-w-[920px] border border-line"
          />

          <div className="mx-auto mt-10 max-w-[720px] space-y-6 text-[1.0625rem] leading-[1.8] text-ink">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            {/* Educational spatial diagram callout */}
            <aside className="my-10 border border-line bg-ivory p-6">
              <div className="grid items-center gap-6 sm:grid-cols-12">
                <svg
                  viewBox="0 0 120 120"
                  aria-hidden="true"
                  className="size-24 shrink-0 text-teal sm:col-span-3"
                  fill="none"
                >
                  <rect x="12" y="12" width="96" height="96" stroke="currentColor" strokeWidth="1.25" />
                  <path d="M44 12v96M76 12v96M12 44h96M12 76h96" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
                  <circle cx="60" cy="60" r="10" stroke="currentColor" strokeWidth="1.25" />
                </svg>
                <div className="sm:col-span-9">
                  <p className="eyebrow text-teal">Directional Context</p>
                  <p className="type-small mt-1 text-muted">
                    Every article introduces general Vastu principles. In practice, natural daylight,
                    structural geometry and compass bearings are evaluated specifically for your
                    property plan.
                  </p>
                  <TextLink href="/courses#basics" className="mt-3">
                    Explore interactive compass diagram
                  </TextLink>
                </div>
              </div>
            </aside>

            <p className="type-caption border-t border-line pt-6 text-muted">
              Vastu Shastra and Astrology are traditional advisory disciplines. Articles are for
              general understanding and do not replace a property-specific consultation or
              structural, architectural, legal or medical advice.
            </p>
          </div>
        </Container>
      </article>

      <Section tone="stone">
        <h2 className="type-section">Continue reading</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-2 lg:gap-12">
          {related.map((item) => (
            <li key={item.id} className="border border-line bg-white p-6">
              <p className="eyebrow text-teal">
                {item.category_name} · {item.reading_time_minutes} min read
              </p>
              <h3 className="type-item mt-2">{item.title}</h3>
              <p className="type-small mt-2 text-muted">{item.excerpt}</p>
              <TextLink href={`/insights/${item.slug}`} className="mt-5">
                Read article
              </TextLink>
            </li>
          ))}
        </ul>
      </Section>

      <ConsultationCta />
    </>
  );
}
