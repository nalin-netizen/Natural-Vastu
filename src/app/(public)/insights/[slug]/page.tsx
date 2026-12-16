import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { getArticleBySlug, listArticles } from "@/data/static-site";

export function generateStaticParams() {
  return listArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: `${article.title} | Natural Vastu Insights`,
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

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  const all = listArticles({ limit: 4 });

  if (!article) {
    notFound();
  }

  const related = all.filter((a) => a.slug !== article.slug).slice(0, 3);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: {
      "@type": "Person",
      name: article.author_name,
    },
    publisher: {
      "@type": "Organization",
      name: "Natural Vastu",
    },
    datePublished: article.published_at || article.created_at,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <article className="bg-white py-12 lg:py-20">
        <div className="nv-container max-w-4xl">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/insights" },
              { label: article.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium text-[#626A65]">
            {article.category_name && (
              <span className="font-semibold tracking-wider text-[#125D60] uppercase">
                {article.category_name}
              </span>
            )}
            <span>·</span>
            <span>By {article.author_name}</span>
            <span>·</span>
            <span>{article.reading_time_minutes} min read</span>
          </div>

          <h1 className="nv-h1 mt-4 text-[#202422]">{article.title}</h1>
          <p className="mt-5 text-[18px] leading-relaxed text-[#626A65]">
            {article.excerpt}
          </p>

          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden bg-[#EDEEE9]">
            <Image
              src={article.cover_image_url}
              alt={article.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 900px"
              priority
            />
          </div>

          <div className="mx-auto mt-10 max-w-[66ch] space-y-6 text-[17.5px] leading-[1.82] text-[#202422]">
            {article.content
              .split(/\n\s*\n/)
              .filter(Boolean)
              .map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
          </div>

          <div className="mx-auto mt-12 max-w-[66ch] border-t border-b border-[#D9DEDA] bg-[#F8F7F4] p-6 text-[14px] text-[#626A65]">
            <strong className="text-[#202422]">Editorial Note:</strong> Vastu Shastra
            and Astrology are traditional practices. Articles are shared for general
            understanding and do not substitute for property-specific consultation or
            structural, architectural, legal, or medical advice.
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-[#D9DEDA] bg-[#F8F7F4] py-16">
          <div className="nv-container">
            <h2 className="nv-h3 text-[#202422]">More from Natural Vastu Insights</h2>
            <div className="mt-8 grid grid-cols-1 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/insights/${r.slug}`}
                  className="group p-6 transition-colors hover:bg-[#F8F7F4]/70"
                >
                  <h3 className="text-[18px] font-medium text-[#202422] group-hover:text-[#125D60]">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] text-[#626A65]">{r.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ConsultationCtaBanner />
    </>
  );
}
