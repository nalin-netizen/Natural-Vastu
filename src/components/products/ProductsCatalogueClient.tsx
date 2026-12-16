"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import type { ProductCategory, ProductRecord } from "@/types/database";

export function ProductsCatalogueClient({
  categories,
  products,
}: {
  categories: ProductCategory[];
  products: ProductRecord[];
}) {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "";
  const initialQuery = searchParams.get("q") || "";

  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    let rows = products;
    if (activeCategory) {
      rows = rows.filter((p) => p.category_slug === activeCategory);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      rows = rows.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.short_description.toLowerCase().includes(q) ||
          (p.category_name ?? "").toLowerCase().includes(q)
      );
    }
    return rows;
  }, [activeCategory, searchQuery, products]);

  return (
    <div className="nv-container">
      {/* Category Filters & Search */}
      <div className="flex flex-col justify-between gap-5 border-b border-[#D9DEDA] pb-7 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("")}
            className={`rounded-[4px] border px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
              !activeCategory
                ? "border-[#125D60] bg-[#125D60] text-white"
                : "border-[#D9DEDA] bg-white text-[#202422] hover:border-[#125D60]"
            }`}
          >
            All categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`rounded-[4px] border px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                activeCategory === cat.slug
                  ? "border-[#125D60] bg-[#125D60] text-white"
                  : "border-[#D9DEDA] bg-white text-[#202422] hover:border-[#125D60]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#626A65]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            aria-label="Search Vastu products"
            className="w-64 rounded-[4px] border border-[#D9DEDA] bg-[#F8F7F4] py-2 pr-3 pl-9 text-[14px] text-[#202422] focus:border-[#125D60] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="nv-fade-swap mt-10 rounded-[4px] border border-[#D9DEDA] bg-[#F8F7F4] p-8">
          <p className="text-[17px] font-medium text-[#202422]">
            No published products matched this filter.
          </p>
          <p className="mt-2 text-[14.5px] text-[#626A65]">
            Reset the filter or contact our team directly to enquire about
            specialized Vastu correction items.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveCategory("");
                setSearchQuery("");
              }}
              className="rounded-[4px] border border-[#202422] bg-white px-4 py-2 text-[13.5px] font-medium text-[#202422]"
            >
              View all products
            </button>
            <Link
              href="/contact"
              className="rounded-[4px] bg-[#125D60] px-4 py-2 text-[13.5px] font-medium text-white"
            >
              Enquire with our team
            </Link>
          </div>
        </div>
      ) : (
        <div
          key={`${activeCategory}-${searchQuery}`}
          className="nv-fade-swap mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col justify-between border-b border-[#D9DEDA] pb-6"
            >
              <div>
                <Link href={`/products/${product.slug}`} className="block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDEEE9]">
                    <Image
                      src={product.image_url}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 31vw"
                    />
                  </div>
                </Link>
                {product.category_name && (
                  <p className="nv-eyebrow mt-4 text-[#125D60]">
                    {product.category_name}
                  </p>
                )}
                <h2 className="nv-h4 mt-1.5 text-[#202422]">
                  <Link href={`/products/${product.slug}`} className="hover:text-[#125D60]">
                    {product.name}
                  </Link>
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#626A65]">
                  {product.short_description}
                </p>
                {product.show_price && product.optional_price !== null && (
                  <p className="mt-3 text-[15px] font-medium text-[#202422]">
                    INR {product.optional_price.toLocaleString("en-IN")}
                  </p>
                )}
              </div>

              <div className="mt-5 pt-2">
                <Link href={`/products/${product.slug}`} className="nv-link text-[14px]">
                  <span>
                    {product.show_price && product.optional_price !== null
                      ? "View product"
                      : "Enquire for details"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
