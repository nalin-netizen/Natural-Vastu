import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductEnquiryForm } from "@/components/forms/ProductEnquiryForm";
import { CompactHero } from "@/components/heroes/CompactHero";
import { ProductDrawing } from "@/components/illustrations/ProductDrawing";
import { ProductGallery } from "@/components/products/ProductGallery";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatPrice, ProductList } from "@/components/shared/ProductList";
import { Section, SectionHeading } from "@/components/ui/Layout";
import { getProductBySlug, listProducts } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { productSchema } from "@/lib/seo/structured-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return listProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  if (!product) return { title: "Product not found" };
  return buildPageMetadata({
    title: `${product.name} | Natural Vastu Products`,
    description: `${product.short_description} Supplied on enquiry with placement guidance from Natural Vastu in Kanpur.`,
    path: `/products/${product.slug}`,
    ...(product.image_url ? { image: product.image_url } : {}),
    imageAlt: product.name,
  });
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
      <JsonLd data={productSchema(product)} />

      <CompactHero
        title={product.name}
        description={product.short_description}
        breadcrumbs={[{ label: "Products", href: "/products" }, { label: product.name }]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="mb-10">
              {product.image_url ? (
                <ProductGallery src={product.image_url} alt={product.name} />
              ) : (
                <figure>
                  <div className="grid aspect-[3/2] place-items-center rounded-base bg-ivory p-6 md:p-10">
                    <ProductDrawing category={product.category_slug} className="size-full text-teal" />
                  </div>
                  <figcaption className="type-caption mt-3 text-muted">
                    Drawing of the type of item, not a photograph. Photographs and current sizes are
                    shared when you enquire.
                  </figcaption>
                </figure>
              )}
            </div>
            <div>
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
            <div className="rounded-base bg-ivory p-5 md:p-8 lg:sticky lg:top-28">
              <h2 className="type-sub">Enquire about this product</h2>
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
        <Section tone="ivory">
          <SectionHeading title="Other products" />
          <ProductList products={others} />
        </Section>
      )}
    </>
  );
}
