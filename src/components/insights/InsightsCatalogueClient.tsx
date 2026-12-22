"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import type { ArticleCategory, ArticleRecord } from "@/types/database";

export function InsightsCatalogueClient({
  categories,
  articles,
}: {
  categories: ArticleCategory[];
  articles: ArticleRecord[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "";
  const urlQuery = searchParams.get("q") || "";
  const [searchInput, setSearchInput] = useState(urlQuery);

  const filteredArticles = useMemo(() => {
    const q = (searchInput || urlQuery).trim().toLowerCase();
    return articles.filter((article) => {
      if (activeCategory && article.category_slug !== activeCategory) {
        return false;
      }
      if (q) {
        const matchesTitle = article.title.toLowerCase().includes(q);
        const matchesExcerpt = article.excerpt.toLowerCase().includes(q);
        const matchesContent = article.content.toLowerCase().includes(q);
        if (!matchesTitle && !matchesExcerpt && !matchesContent) return false;
      }
      return true;
    });
  }, [articles, activeCategory, searchInput, urlQuery]);

  function handleCategoryClick(slug: string) {
    const params = new URLSearchParams();
    if (slug) params.set("category", slug);
    if (searchInput.trim()) params.set("q", searchInput.trim());
    const qs = params.toString();
    router.push(qs ? `/insights?${qs}` : "/insights", { scroll: false });
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (activeCategory) params.set("category", activeCategory);
    if (searchInput.trim()) params.set("q", searchInput.trim());
    const qs = params.toString();
    router.push(qs ? `/insights?${qs}` : "/insights", { scroll: false });
  }

  const showMagazineLead =
    !activeCategory && !searchInput.trim() && filteredArticles.length > 1;
  const lead = showMagazineLead ? filteredArticles[0] : null;
  const rest = showMagazineLead ? filteredArticles.slice(1) : filteredArticles;

  return (
    <div className="nv-container">
      <div className="flex flex-col justify-between gap-5 border-b border-[#D9DEDA] pb-7 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategoryClick("")}
            className={`min-h-[42px] rounded-[2px] border px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-160 ${
              !activeCategory
                ? "border-[#125D60] bg-[#125D60] text-white"
                : "border-[#D9DEDA] bg-white text-[#202422] hover:border-[#125D60]"
            }`}
          >
            All topics
          </button>
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => handleCategoryClick(cat.slug)}
              className={`min-h-[42px] rounded-[2px] border px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-160 ${
                activeCategory === cat.slug
                  ? "border-[#125D60] bg-[#125D60] text-white"
                  : "border-[#D9DEDA] bg-white text-[#202422] hover:border-[#125D60]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearchSubmit} className="flex w-full items-center gap-2 lg:w-auto">
          <div className="relative min-w-0 flex-1 lg:flex-none">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#626A65]"
              aria-hidden="true"
            />
            <input
              type="search"
              name="q"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search insights"
              className="h-12 w-full rounded-[2px] border border-[#D9DEDA] bg-[#F8F7F4] pr-3.5 pl-10 text-[14.5px] text-[#202422] transition-colors duration-160 focus:border-[#125D60] focus:bg-white focus:outline-none lg:w-60"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-[2px] border border-[#202422] px-4 text-[13.5px] font-medium text-[#202422] transition-colors duration-160 hover:bg-[#202422] hover:text-white"
          >
            Search
          </button>
        </form>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="mt-10 border border-[#D9DEDA] bg-[#F8F7F4] p-8">
          <p className="text-[17px] font-medium text-[#202422]">
            No articles matched your query.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchInput("");
              router.push("/insights", { scroll: false });
            }}
            className="nv-link mt-3 text-[14px]"
          >
            View all published articles
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {/* Magazine Lead Feature */}
          {lead && (
            <article className="border-b border-[#D9DEDA] pb-12">
              <Link
                href={`/insights/${lead.slug}`}
                className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2] lg:col-span-7">
                  <Image
                    src={lead.cover_image_url}
                    alt={lead.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    priority
                  />
                </div>
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 text-[12px] text-[#626A65]">
                    <span className="font-medium tracking-wider text-[#125D60] uppercase">
                      Featured · {lead.category_name || "Insights"}
                    </span>
                    <span>·</span>
                    <span>{lead.reading_time_minutes} min read</span>
                  </div>
                  <h2 className="nv-h2 mt-3 text-[#202422] group-hover:text-[#125D60]">
                    {lead.title}
                  </h2>
                  <p className="nv-prose mt-3">{lead.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#125D60]">
                    <span>Read article</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </article>
          )}

          {/* Supporting Articles Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => (
              <article key={article.id} className="group flex flex-col border-b border-[#D9DEDA] pb-6">
                <Link href={`/insights/${article.slug}`} className="block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2]">
                    <Image
                      src={article.cover_image_url}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 31vw"
                    />
                  </div>
                </Link>
                <div className="mt-4 flex items-center gap-2 text-[12.5px] text-[#626A65]">
                  {article.category_name && (
                    <span className="font-medium tracking-wider text-[#125D60] uppercase">
                      {article.category_name}
                    </span>
                  )}
                  <span>·</span>
                  <span>{article.reading_time_minutes} min read</span>
                </div>
                <h2 className="nv-h4 mt-1.5 text-[#202422] group-hover:text-[#125D60]">
                  <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#626A65]">
                  {article.excerpt}
                </p>
                <Link
                  href={`/insights/${article.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#125D60]"
                >
                  <span>Read article</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-180 group-hover:translate-x-[4px]"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
