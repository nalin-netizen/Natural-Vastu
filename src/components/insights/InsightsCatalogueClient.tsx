"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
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

  return (
    <div className="nv-container">
      <div className="flex flex-col justify-between gap-5 border-b border-[#D9DEDA] pb-7 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategoryClick("")}
            className={`rounded-[4px] border px-3.5 py-2 text-[13.5px] font-medium ${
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
              className={`rounded-[4px] border px-3.5 py-2 text-[13.5px] font-medium ${
                activeCategory === cat.slug
                  ? "border-[#125D60] bg-[#125D60] text-white"
                  : "border-[#D9DEDA] bg-white text-[#202422] hover:border-[#125D60]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#626A65]" />
            <input
              type="search"
              name="q"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search insights"
              className="w-60 rounded-[4px] border border-[#D9DEDA] bg-[#F8F7F4] py-2 pr-3 pl-9 text-[14px] focus:border-[#125D60] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-[4px] border border-[#202422] px-4 py-2 text-[13.5px] font-medium text-[#202422] hover:bg-[#202422] hover:text-white"
          >
            Search
          </button>
        </form>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="mt-10 rounded-[4px] border border-[#D9DEDA] bg-[#F8F7F4] p-8">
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
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article key={article.id} className="group flex flex-col">
              <Link href={`/insights/${article.slug}`} className="block">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#D9DEDA] bg-[#F8F7F4]">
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
              <h2 className="nv-h4 mt-1.5 text-[#202422] group-hover:text-[#125D60]">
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
  );
}
