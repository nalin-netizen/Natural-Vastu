import type { Metadata } from "next";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { ProductsCatalogueClient } from "@/components/products/ProductsCatalogueClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Layout";
import { listProductCategories, listProducts } from "@/data/static-site";
import { whatsappHref } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqPageSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Curated Vastu Products & Essentials | Natural Vastu",
  description:
    "Vastu yantras, brass and crystal pyramids, and directional correction strips from Natural Vastu in Kanpur, supplied strictly with placement advice.",
  path: "/products",
  image: "/images/service-products.jpg",
  imageAlt: "Traditional Vastu yantra, brass pyramid and directional strips",
});

const guidanceItems = [
  {
    title: "Assessment before placement",
    detail:
      "Products are selected only after reviewing the floor plan orientation so nothing is placed blindly or without relevance.",
  },
  {
    title: "Direct placement advice",
    detail:
      "Every enquiry is reviewed personally, with guidance on whether an item is appropriate for your home, office or factory.",
  },
  {
    title: "Additional categories on request",
    detail:
      "Specialized aroma remedies, gemstones, crystal balances and energy tools are arranged directly through consultation.",
  },
];

const productFaqs = [
  {
    id: "prod-need",
    title: "Do I need a consultation before ordering a Vastu product?",
    content:
      "Yes, sharing your floor plan or directional context helps verify whether a specific yantra, pyramid or strip is actually needed and where it should be placed.",
  },
  {
    id: "prod-price",
    title: "How are pricing and availability confirmed?",
    content:
      "Each product enquiry specifies the item and your property context; current availability, size options and pricing are confirmed directly by phone, email or WhatsApp.",
  },
];

export default function ProductsPage() {
  const products = listProducts();
  const categories = listProductCategories();
  const onRequest = categories.filter(
    (category) => !products.some((product) => product.category_id === category.id)
  );

  return (
    <>
      <JsonLd data={faqPageSchema(productFaqs, "/products")} />
      <EditorialHero
        eyebrow="Curated Catalogue"
        title="Thoughtfully selected Vastu essentials."
        description="Traditional yantras, pyramids and directional strips supplied on enquiry with placement guidance suited to your layout."
        breadcrumbs={[{ label: "Products" }]}
        image={{
          src: "/images/service-products.jpg",
          alt: "Brass yantra, compass and traditional Vastu corrective tools",
        }}
        caption="Supplied strictly on enquiry alongside property-specific placement notes."
      >
        <LinkButton href="#catalogue">Browse the Catalogue</LinkButton>
        <LinkButton href="/book-consultation" variant="secondary">
          Ask What Fits Your Space
        </LinkButton>
      </EditorialHero>

      <Section id="catalogue">
        <SectionHeading
          title="Vastu products and corrective tools"
          description="Select an item to review its materials, placement guidance and enquiry form."
        />
        <ProductsCatalogueClient products={products} categories={categories} />
      </Section>

      {onRequest.length > 0 && (
        <Section tone="ivory">
          <SectionHeading
            title="Arranged through consultation"
            description="These categories are sourced for a specific property rather than listed online."
            action={
              <LinkButton
                href={whatsappHref(
                  "Hello Natural Vastu, I would like to ask about your Vastu products."
                )}
                variant="secondary"
              >
                Ask on WhatsApp
              </LinkButton>
            }
          />
          <dl className="border-t border-line">
            {onRequest.map((category) => (
              <div
                key={category.id}
                className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[2fr_3fr]"
              >
                <dt className="font-semibold text-ink">{category.name}</dt>
                <dd className="type-small text-muted">{category.description}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <Section>
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="type-sub">How products are recommended</h2>
            <dl className="mt-6 border-t border-line">
              {guidanceItems.map((item) => (
                <div key={item.title} className="border-b border-line py-4">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="type-small mt-1 text-muted">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="type-sub">Product enquiries and placement</h2>
            <div className="mt-6">
              <Accordion name="product-faqs" items={productFaqs} />
            </div>
          </div>
        </div>
      </Section>

      <ConsultationCta />
    </>
  );
}
