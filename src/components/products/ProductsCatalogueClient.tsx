"use client";

import { useMemo, useState } from "react";
import { ProductList } from "@/components/shared/ProductList";
import type { ProductCategory, ProductRecord } from "@/types/database";
import { cn } from "@/lib/utils";

export function ProductsCatalogueClient({
  products,
  categories,
}: {
  products: ProductRecord[];
  categories: ProductCategory[];
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [query, setQuery] = useState("");

  const activeCategories = useMemo(
    () => categories.filter((c) => products.some((p) => p.category_id === c.id)),
    [categories, products]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = selectedSlug === "all" || p.category_slug === selectedSlug;
      const queryOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.short_description.toLowerCase().includes(q) ||
        (p.category_name?.toLowerCase().includes(q) ?? false);
      return catOk && queryOk;
    });
  }, [products, selectedSlug, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter products by category" className="flex flex-wrap gap-2">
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
            All ({products.length})
          </button>
          {activeCategories.map((category) => (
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
          <label htmlFor="product-search" className="sr-only">
            Search Vastu products
          </label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search items..."
            className="h-10 w-full rounded-base border border-field bg-white px-3.5 text-sm text-ink placeholder:text-muted focus:border-teal focus:outline-none"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <ProductList products={filtered} />
      ) : (
        <div className="border border-line bg-ivory p-8 text-center">
          <p className="font-semibold text-ink">No matching products found.</p>
          <p className="type-small mt-1 text-muted">
            Clear your search or filter to view all available Vastu essentials.
          </p>
        </div>
      )}
    </div>
  );
}
