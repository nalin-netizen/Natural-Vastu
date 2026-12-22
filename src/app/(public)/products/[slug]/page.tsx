import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductEnquiryForm } from "@/components/forms/ProductEnquiryForm";
import { CompactHero } from "@/components/heroes/CompactHero";
import { ProductGallery } from "@/components/products/ProductGallery";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatPrice, ProductList } from "@/components/shared/ProductList";
import { Section, SectionHeading } from "@/components/ui/Layout";
import { getProductBySlug, listProducts } from "@/data/static-site";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return listProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.short_description,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();

  const facts = [
    ["Category", product.category_name],
    ["Materials & finish", product.material_details],
    ["Traditional placement", product.usage_guidance],
    ["Pricing", formatPrice(product) ?? "Confirmed on enquiry"],
    ["Availability", "Supplied on consultation enquiry"],
  ].filter(([, value]) => value);

  const others = listProducts().filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.full_description,
          category: product.category_name,
          brand: { "@type": "Brand", name: "Natural Vastu" },
        }}
      />

      <CompactHero
        eyebrow={product.category_name ?? "Vastu Product"}
        title={product.name}
        description={product.short_description}
        breadcrumbs={[{ label: "Products", href: "/products" }, { label: product.name }]}
      />

      <Section tone="white" className="border-b border-line">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            {product.image_url ? (
              <ProductGallery
                src={product.image_url}
                alt={product.name}
                caption="Inspect close-up details; placement guidance is provided according to your floor plan."
              />
            ) : (
              <div className="border border-line bg-ivory p-8">
                <p className="eyebrow text-teal">{product.category_name}</p>
                <h2 className="type-sub mt-2">{product.name}</h2>
                <p className="type-small mt-2 text-muted">
                  Product photographs are shared upon enquiry. Submit the form to receive options
                  suited to your property.
                </p>
              </div>
            )}

            <div className="mt-8 border-t border-line pt-6">
              <h2 className="type-sub">Overview and specifications</h2>
              <p className="mt-3 text-muted">{product.full_description}</p>
              <dl className="type-small mt-6 border-t border-line">
                {facts.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[1fr_2fr] gap-4 border-b border-line py-3.5"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-line bg-ivory p-6 md:p-8 lg:sticky lg:top-28">
              <p className="eyebrow text-teal">Enquiry & Placement</p>
              <h2 className="type-sub mt-2">Enquire about {product.name}</h2>
              <p className="type-small mt-2 mb-6 text-muted">
                Share your contact details and property type so Ajay Gaurh can confirm suitability
                and placement direction.
              </p>
              <ProductEnquiryForm productId={product.id} productName={product.name} />
            </div>
          </div>
        </div>
      </Section>

      {others.length > 0 && (
        <Section tone="stone">
          <SectionHeading eyebrow="Catalogue" title="Related Vastu essentials" />
          <ProductList products={others} />
        </Section>
      )}
    </>
  );
}
