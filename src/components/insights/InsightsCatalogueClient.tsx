"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { LinkCue } from "@/components/ui/Button";
import { FilterBar } from "@/components/ui/FilterBar";
import { StatusMessage } from "@/components/ui/StatusMessage";
import type { ArticleCategory, ArticleRecord } from "@/types/database";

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

  if (articles.length === 0) return <StatusMessage message="No articles have been published yet." />;

  return (
    <div>
      <FilterBar
        id="insight-search"
        label="Filter articles by category"
        allLabel="All articles"
        options={categories}
        selected={selectedSlug}
        onSelect={setSelectedSlug}
        query={query}
        onQuery={setQuery}
        searchLabel="Search articles"
        resultCount={filtered.length}
      />

      {lead ? (
        <>
          <Link
            href={`/insights/${lead.slug}`}
            className="group grid items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-16"
          >
            <Photo
              src={lead.cover_image_url}
              alt=""
              priority
              sizes="(min-width: 768px) 58vw, 100vw"
              className="aspect-[3/2] md:col-span-7 lg:aspect-[16/10]"
            />
            <div className="md:col-span-5">
              <p className="type-caption text-muted">{meta(lead)}</p>
              <h2 className="type-section mt-2 transition-colors group-hover:text-teal">
                {lead.title}
              </h2>
              <p className="mt-3 text-muted">{lead.excerpt}</p>
              <LinkCue className="mt-6">Read article</LinkCue>
            </div>
          </Link>

          {rest.length > 0 && (
            <ul className="mt-10 border-t border-line lg:mt-16">
              {rest.map((article) => (
                <li key={article.id} className="border-b border-line">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="group grid grid-cols-[6rem_1fr] items-start gap-x-4 py-6 md:grid-cols-12 md:items-center md:gap-x-8 md:py-8 lg:gap-x-16"
                  >
                    <Photo
                      src={article.cover_image_url}
                      alt=""
                      sizes="(min-width: 768px) 25vw, 96px"
                      className="aspect-square md:col-span-3 md:aspect-[3/2]"
                    />
                    <div className="md:col-span-9">
                      <p className="type-caption text-muted">{meta(article)}</p>
                      <h2 className="type-sub mt-1 transition-colors group-hover:text-teal">
                        {article.title}
                      </h2>
                      <p className="type-small mt-2 max-w-[64ch] text-muted max-md:hidden">
                        {article.excerpt}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <StatusMessage
          message="No articles match your selection."
          actionLabel="Clear search and filter"
          onAction={() => {
            setQuery("");
            setSelectedSlug("all");
          }}
        />
      )}
    </div>
  );
}
