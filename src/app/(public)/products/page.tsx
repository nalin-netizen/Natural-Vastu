import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import { listProductCategories, listProducts } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Vastu Products | Yantra, Pyramids & Correction Strips",
  description:
    "Explore traditional Vastu correction products including Vastu Yantra, Pyramids, Vastu Strips, and Energy Balancing remedies at Natural Vastu.",
  alternates: { canonical: "/products" },
};

export default async function ProductsCataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const activeCategory = sp.category || "";
  const searchQuery = sp.q || "";

  const [categories, products] = await Promise.all([
    listProductCategories(false),
    listProducts({
      includeDrafts: false,
      categorySlug: activeCategory || undefined,
      search: searchQuery || undefined,
    }),
  ]);

  return (
    <>
      <InternalHero
        eyebrow="Product catalogue"
        title="Traditional Vastu products"
        description="Explore traditional Vastu yantras, pyramids, strips, and specialized correction products. Submit an enquiry for personalized property guidance."
        breadcrumbs={[{ label: "Products" }]}
        imageUrl="/images/service-products.jpg"
        imageAlt="Classic brushed brass directional instrument"
      />

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          {/* Category Filters & Search */}
          <div className="flex flex-col justify-between gap-5 border-b border-[#D9DEDA] pb-7 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2">
              <Link
                href="/products"
                className={`rounded-[2px] border px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                  !activeCategory
                    ? "border-[#125D60] bg-[#125D60] text-white"
                    : "border-[#D9DEDA] bg-white text-[#1D211F] hover:border-[#125D60]"
                }`}
              >
                All categories
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${encodeURIComponent(cat.slug)}${searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ""}`}
                  className={`rounded-[2px] border px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                    activeCategory === cat.slug
                      ? "border-[#125D60] bg-[#125D60] text-white"
                      : "border-[#D9DEDA] bg-white text-[#1D211F] hover:border-[#125D60]"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            <form action="/products" method="GET" className="flex items-center gap-2">
              {activeCategory && (
                <input type="hidden" name="category" value={activeCategory} />
              )}
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#626A65]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  name="q"
                  defaultValue={searchQuery}
                  placeholder="Search products..."
                  aria-label="Search Vastu products"
                  className="w-60 rounded-[2px] border border-[#D9DEDA] bg-[#F7F6F2] py-2 pr-3 pl-9 text-[14px] text-[#1D211F] focus:border-[#125D60] focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-[2px] border border-[#1D211F] px-4 py-2 text-[13.5px] font-medium text-[#1D211F] hover:bg-[#1D211F] hover:text-white"
              >
                Filter
              </button>
            </form>
          </div>

          {products.length === 0 ? (
            <div className="mt-10 rounded-[2px] border border-[#D9DEDA] bg-[#F7F6F2] p-8">
              <p className="text-[17px] font-medium text-[#1D211F]">
                No published products matched this filter.
              </p>
              <p className="mt-2 text-[14.5px] text-[#626A65]">
                Reset the filter or contact our team directly to enquire about
                specialized Vastu correction items.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="rounded-[2px] border border-[#1D211F] bg-white px-4 py-2 text-[13.5px] font-medium text-[#1D211F]"
                >
                  View all products
                </Link>
                <Link
                  href="/contact"
                  className="rounded-[2px] bg-[#125D60] px-4 py-2 text-[13.5px] font-medium text-white"
                >
                  Enquire with our team
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col justify-between rounded-[2px] border border-[#D9DEDA] bg-white p-5"
                >
                  <div>
                    <Link href={`/products/${product.slug}`} className="block">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#F7F6F2]">
                        <Image
                          src={product.image_url}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 31vw"
                        />
                      </div>
                    </Link>
                    {product.category_name && (
                      <p className="mt-4 text-[12.5px] font-medium text-[#125D60]">
                        {product.category_name}
                      </p>
                    )}
                    <h2 className="nv-h4 mt-1 text-[#1D211F]">
                      <Link href={`/products/${product.slug}`} className="hover:text-[#125D60]">
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#626A65]">
                      {product.short_description}
                    </p>
                    {product.show_price && product.optional_price !== null && (
                      <p className="mt-3 text-[15px] font-medium text-[#1D211F]">
                        INR {product.optional_price.toLocaleString("en-IN")}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 border-t border-[#D9DEDA] pt-4">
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
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
