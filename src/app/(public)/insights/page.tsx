import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import { listArticleCategories, listArticles } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Vastu Insights & Articles | Natural Vastu",
  description:
    "Educational articles on residential Vastu, non-demolition remedies, directional colours, and consultation preparation by Ajay Gaurh.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const activeCategory = sp.category || "";
  const searchQuery = sp.q || "";

  const [categories, articles] = await Promise.all([
    listArticleCategories(false),
    listArticles({
      includeDrafts: false,
      categorySlug: activeCategory || undefined,
      search: searchQuery || undefined,
    }),
  ]);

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
        <div className="nv-container">
          <div className="flex flex-col justify-between gap-5 border-b border-[#D9DEDA] pb-7 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2">
              <Link
                href="/insights"
                className={`rounded-[2px] border px-3.5 py-2 text-[13.5px] font-medium ${
                  !activeCategory
                    ? "border-[#125D60] bg-[#125D60] text-white"
                    : "border-[#D9DEDA] bg-white text-[#1D211F] hover:border-[#125D60]"
                }`}
              >
                All topics
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/insights?category=${encodeURIComponent(cat.slug)}`}
                  className={`rounded-[2px] border px-3.5 py-2 text-[13.5px] font-medium ${
                    activeCategory === cat.slug
                      ? "border-[#125D60] bg-[#125D60] text-white"
                      : "border-[#D9DEDA] bg-white text-[#1D211F] hover:border-[#125D60]"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            <form action="/insights" method="GET" className="flex items-center gap-2">
              {activeCategory && (
                <input type="hidden" name="category" value={activeCategory} />
              )}
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#626A65]" />
                <input
                  type="search"
                  name="q"
                  defaultValue={searchQuery}
                  placeholder="Search articles..."
                  aria-label="Search insights"
                  className="w-60 rounded-[2px] border border-[#D9DEDA] bg-[#F7F6F2] py-2 pr-3 pl-9 text-[14px] focus:border-[#125D60] focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-[2px] border border-[#1D211F] px-4 py-2 text-[13.5px] font-medium text-[#1D211F] hover:bg-[#1D211F] hover:text-white"
              >
                Search
              </button>
            </form>
          </div>

          {articles.length === 0 ? (
            <div className="mt-10 rounded-[2px] border border-[#D9DEDA] bg-[#F7F6F2] p-8">
              <p className="text-[17px] font-medium text-[#1D211F]">
                No articles matched your query.
              </p>
              <Link
                href="/insights"
                className="nv-link mt-3 text-[14px]"
              >
                View all published articles
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <article key={article.id} className="group flex flex-col">
                  <Link href={`/insights/${article.slug}`} className="block">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[#D9DEDA] bg-[#F7F6F2]">
                      <Image
                        src={article.cover_image_url}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, 31vw"
                      />
                    </div>
                  </Link>
                  <div className="mt-4 flex items-center gap-2 text-[13px] text-[#626A65]">
                    {article.category_name && (
                      <span className="font-medium text-[#125D60]">
                        {article.category_name}
                      </span>
                    )}
                    <span>·</span>
                    <span>{article.reading_time_minutes} min read</span>
                  </div>
                  <h2 className="nv-h4 mt-1.5 text-[#1D211F] group-hover:text-[#125D60]">
                    <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#626A65]">
                    {article.excerpt}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
