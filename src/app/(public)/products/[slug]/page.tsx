import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProductEnquiryForm } from "@/components/forms/ProductEnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { getProductBySlug, listProducts } from "@/data/static-site";

export function generateStaticParams() {
  return listProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} | Natural Vastu Products`,
    description: product.short_description,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const allProducts = listProducts();

  if (!product) {
    notFound();
  }

  const related = allProducts.filter((p) => p.slug !== product.slug).slice(0, 3);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.full_description,
    category: product.category_name || "Vastu Remedy Product",
    brand: {
      "@type": "Brand",
      name: "Natural Vastu",
    },
  };

  return (
    <>
      <JsonLd data={productSchema} />
      <section className="bg-white py-12 lg:py-18">
        <div className="nv-container">
          <Breadcrumbs
            items={[
              { label: "Products", href: "/products" },
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2]">
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  priority
                />
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <h2 className="nv-h4 text-[#202422]">Product overview</h2>
                  <p className="nv-prose mt-2.5">{product.full_description}</p>
                </div>

                {product.usage_guidance && (
                  <div className="border-t border-[#D9DEDA] pt-5">
                    <h2 className="nv-h4 text-[#202422]">Usage guidance</h2>
                    <p className="nv-prose mt-2">{product.usage_guidance}</p>
                  </div>
                )}

                {product.material_details && (
                  <div className="border-t border-[#D9DEDA] pt-5">
                    <h2 className="nv-h4 text-[#202422]">Material details</h2>
                    <p className="nv-prose mt-2">{product.material_details}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div>
                {product.category_name && (
                  <p className="text-[13px] font-medium text-[#125D60]">
                    {product.category_name}
                  </p>
                )}
                <h1 className="nv-h2 mt-1.5 text-[#202422]">{product.name}</h1>
                <p className="nv-prose mt-3">{product.short_description}</p>
                {product.show_price && product.optional_price !== null ? (
                  <p className="mt-4 text-[20px] font-medium text-[#125D60]">
                    INR {product.optional_price.toLocaleString("en-IN")}
                  </p>
                ) : (
                  <p className="mt-4 inline-block border border-[#DDDCD4] bg-[#F8F6F0] px-3 py-1.5 text-[13px] font-medium text-[#125D60]">
                    Availability: Curated on Consultation / Enquiry Basis
                  </p>
                )}
              </div>

              <ProductEnquiryForm productId={product.id} productName={product.name} />
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-14 border-t border-[#D9DEDA] pt-10">
              <h2 className="nv-h3 text-[#202422]">Related Vastu products</h2>
              <div className="mt-6 grid grid-cols-1 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] md:grid-cols-3 md:divide-x md:divide-y-0">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.slug}`}
                    className="group p-5 transition-colors hover:bg-[#F8F7F4]/70"
                  >
                    <h3 className="nv-h4 text-[#202422] group-hover:text-[#125D60]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-[14.5px] text-[#626A65]">
                      {item.short_description}
                    </p>
                    <span className="nv-link mt-4 text-[13.5px]">
                      <span>View product</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
