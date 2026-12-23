"use client";

import { useMemo, useState } from "react";
import { ProductList } from "@/components/shared/ProductList";
import { FilterBar } from "@/components/ui/FilterBar";
import { StatusMessage } from "@/components/ui/StatusMessage";
import type { ProductCategory, ProductRecord } from "@/types/database";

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

  if (products.length === 0) return <StatusMessage message="No products are listed at the moment." />;

  return (
    <div>
      <FilterBar
        id="product-search"
        label="Filter products by category"
        allLabel="All products"
        options={activeCategories}
        selected={selectedSlug}
        onSelect={setSelectedSlug}
        query={query}
        onQuery={setQuery}
        searchLabel="Search products"
        resultCount={filtered.length}
      />

      {filtered.length > 0 ? (
        <ProductList products={filtered} />
      ) : (
        <StatusMessage
          message="No products match your selection."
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
