"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

/** Category filter and search used by the product and article catalogues. */
export function FilterBar({
  id,
  label,
  allLabel,
  options,
  selected,
  onSelect,
  query,
  onQuery,
  searchLabel,
  resultCount,
}: {
  id: string;
  label: string;
  allLabel: string;
  options: { slug: string; name: string }[];
  selected: string;
  onSelect: (slug: string) => void;
  query: string;
  onQuery: (query: string) => void;
  searchLabel: string;
  resultCount: number;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8 lg:mb-10">
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {[{ slug: "all", name: allLabel }, ...options].map((option) => {
          const active = option.slug === selected;
          return (
            <button
              key={option.slug}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(option.slug)}
              className={cn(
                "min-h-11 rounded-base border px-4 text-sm font-medium transition-colors",
                active
                  ? "border-teal bg-teal text-white"
                  : "border-line bg-white hover:border-teal hover:text-teal"
              )}
            >
              {option.name}
            </button>
          );
        })}
      </div>

      <div className="relative w-full md:w-72 md:shrink-0">
        <label htmlFor={id} className="sr-only">
          {searchLabel}
        </label>
        <Search
          className="pointer-events-none absolute top-3 left-3.5 size-5 stroke-[1.75] text-muted"
          aria-hidden="true"
        />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Search"
          className="h-11 w-full rounded-base border border-field bg-white pr-3 pl-11 text-base transition-colors placeholder:text-muted focus:border-teal focus:outline-2 focus:outline-offset-0 focus:outline-teal"
        />
      </div>
      <p role="status" className="sr-only">
        {resultCount} {resultCount === 1 ? "result" : "results"}
      </p>
    </div>
  );
}
