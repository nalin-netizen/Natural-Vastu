"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { TextLink } from "@/components/ui/Button";
import type { ArticleCategory, ArticleRecord } from "@/types/database";
import { cn } from "@/lib/utils";

const meta = (article: ArticleRecord) =>
  [article.category_name, `${article.reading_time_minutes} min read`].filter(Boolean).join(" · ");

export function InsightsCatalogueClient({
  articles,
  categories,
}: {
  articles: ArticleRecord[];
  categories: ArticleCategory[];
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const catOk = selectedSlug === "all" || a.category_slug === selectedSlug;
      const queryOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [articles, selectedSlug, query]);

  const [lead, ...rest] = filtered;

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSlug("all")}
            className={cn(
              "min-h-10 rounded-base border px-4 text-sm font-medium transition-colors",
              selectedSlug === "all"
                ? "border-teal bg-teal text-white"
                : "border-line bg-white text-ink hover:border-teal hover:text-teal"
            )}
          >
            All Articles
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedSlug(category.slug)}
              className={cn(
                "min-h-10 rounded-base border px-4 text-sm font-medium transition-colors",
                selectedSlug === category.slug
                  ? "border-teal bg-teal text-white"
                  : "border-line bg-white text-ink hover:border-teal hover:text-teal"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="w-full md:w-64">
          <label htmlFor="insight-search" className="sr-only">
            Search insights articles
          </label>
          <input
            id="insight-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics..."
            className="h-10 w-full rounded-base border border-field bg-white px-3.5 text-sm text-ink placeholder:text-muted focus:border-teal focus:outline-none"
          />
        </div>
      </div>

      {lead ? (
        <>
          <Link
            href={`/insights/${lead.slug}`}
            className="group grid items-center gap-8 border border-line bg-ivory p-5 transition-colors hover:border-teal lg:grid-cols-12 lg:gap-12 lg:p-6"
          >
            <Photo
              src={lead.cover_image_url}
              alt={lead.title}
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="aspect-[16/9] lg:col-span-7"
              imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="lg:col-span-5">
              <p className="eyebrow text-teal">Featured · {meta(lead)}</p>
              <h2 className="type-section mt-3 transition-colors group-hover:text-teal">
                {lead.title}
              </h2>
              <p className="mt-4 text-muted">{lead.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal">
                Read full article →
              </span>
            </div>
          </Link>

          {rest.length > 0 && (
            <ul className="mt-10 border-t border-line lg:mt-12">
              {rest.map((article) => (
                <li key={article.id} className="border-b border-line">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="group grid gap-x-10 gap-y-4 py-7 md:grid-cols-12 md:items-center"
                  >
                    <Photo
                      src={article.cover_image_url}
                      alt={article.title}
                      sizes="(min-width: 768px) 25vw, 100vw"
                      className="aspect-[16/9] border border-line md:col-span-3 md:aspect-[4/3]"
                    />
                    <div className="md:col-span-9">
                      <p className="eyebrow text-teal">{meta(article)}</p>
                      <h3 className="type-sub mt-2 transition-colors group-hover:text-teal">
                        {article.title}
                      </h3>
                      <p className="type-small mt-2 max-w-[64ch] text-muted">{article.excerpt}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <div className="border border-line bg-ivory p-8 text-center">
          <p className="font-semibold text-ink">No matching articles found.</p>
          <p className="type-small mt-1 text-muted">
            Reset the topic filter to browse all essays by Ajay Gaurh.
          </p>
        </div>
      )}

      <div className="mt-12 grid gap-6 border border-line bg-stone p-7 md:grid-cols-12 md:items-center">
        <div className="md:col-span-8">
          <p className="eyebrow text-teal">Educational Explorer</p>
          <h3 className="type-item mt-1">Study the eight directions and Panch Tatva</h3>
          <p className="type-small mt-2 text-muted">
            Try our interactive directional compass and elemental overview in the Learning section.
          </p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <TextLink href="/courses#basics">Open Vastu basics</TextLink>
        </div>
      </div>
    </div>
  );
}
