import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InsightsShareActions } from "@/components/insights/InsightsShareActions";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { TextLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { getArticleBySlug, listArticles } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleSchema } from "@/lib/seo/structured-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return listArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticleBySlug((await params).slug);
  if (!article) return { title: "Article not found" };
  return buildPageMetadata({
    title: `${article.title} | Natural Vastu`,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    image: article.cover_image_url,
    imageAlt: article.title,
    type: "article",
    publishedTime: article.published_at,
    modifiedTime: article.updated_at,
    authors: [article.author_name],
  });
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
      <JsonLd data={articleSchema(article)} />

      <article data-tone="white" className="bg-white">
        <div className="bg-ivory">
          <Container className="pt-5 pb-10 lg:pt-6 lg:pb-14">
            <Breadcrumbs items={[{ label: "Insights", href: "/insights" }, { label: article.title }]} />
            <div className="mx-auto mt-8 max-w-[720px] lg:mt-10">
              <p className="eyebrow text-teal">{article.category_name}</p>
              <h1 className="type-page mt-2">{article.title}</h1>
              <p className="mt-4 text-muted md:text-[1.0625rem]">{article.excerpt}</p>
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

        <Container className="py-10 lg:py-16">
          <Photo
            src={article.cover_image_url}
            alt={article.title}
            priority
            sizes="(min-width: 1024px) 960px, 100vw"
            className="mx-auto aspect-[3/2] max-w-[960px] md:aspect-[16/9]"
          />

          <div className="mx-auto mt-10 max-w-[720px] space-y-6 text-[1.0625rem] leading-[1.7] lg:mt-12">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <aside className="my-10 rounded-base bg-ivory p-6 md:p-8">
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
                  <h2 className="type-item">Applying this to your property</h2>
                  <p className="type-small mt-2 text-muted">
                    Every article introduces general Vastu principles. In practice, natural daylight,
                    structural geometry and compass bearings are evaluated specifically for your
                    property plan.
                  </p>
                  <TextLink href="/courses#basics" className="mt-3">
                    Explore the eight directions
                  </TextLink>
                </div>
              </div>
            </aside>

            <div className="border-t border-line pt-6">
              <p className="type-small text-muted">
                Related consultation service:{" "}
                <Link
                  href="/services/vastu-visit"
                  className="font-semibold text-teal underline underline-offset-4"
                >
                  Vastu Visit
                </Link>{" "}
                ·{" "}
                <Link
                  href="/services/vastu-dosh-nivaran"
                  className="font-semibold text-teal underline underline-offset-4"
                >
                  Vastu Dosh Nivaran
                </Link>{" "}
                ·{" "}
                <Link
                  href="/about/ajay-gaurh"
                  className="font-semibold text-teal underline underline-offset-4"
                >
                  About Ajay Gaurh
                </Link>
              </p>
            </div>

            <p className="type-caption border-t border-line pt-6 text-muted">
              Vastu Shastra and Astrology are traditional advisory disciplines. Articles are for
              general understanding and do not replace a property-specific consultation or
              structural, architectural, legal or medical advice.
            </p>
          </div>
        </Container>
      </article>

      <Section tone="ivory">
        <h2 className="type-section">Continue reading</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-2 lg:mt-10 lg:gap-16">
          {related.map((item) => (
            <li key={item.id}>
              <Link
                href={`/insights/${item.slug}`}
                className="group grid grid-cols-[6rem_1fr] items-start gap-4 lg:grid-cols-[12rem_1fr] lg:gap-6"
              >
                <Photo
                  src={item.cover_image_url}
                  alt=""
                  sizes="192px"
                  className="aspect-square lg:aspect-[4/3]"
                />
                <div>
                  <p className="type-caption text-muted">
                    {item.category_name} · {item.reading_time_minutes} min read
                  </p>
                  <h3 className="type-item mt-1 transition-colors group-hover:text-teal">
                    {item.title}
                  </h3>
                  <p className="type-small mt-2 text-muted max-lg:hidden">{item.excerpt}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ConsultationCta />
    </>
  );
}
