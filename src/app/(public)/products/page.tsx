import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsCatalogueClient } from "@/components/products/ProductsCatalogueClient";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import { listProductCategories, listProducts } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Vastu Products | Yantra, Pyramids & Correction Strips",
  description:
    "Explore traditional Vastu correction products including Vastu Yantra, Pyramids, Vastu Strips, and Energy Balancing remedies at Natural Vastu.",
  alternates: { canonical: "/products" },
};

export default function ProductsCataloguePage() {
  const categories = listProductCategories();
  const products = listProducts();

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
        <Suspense fallback={null}>
          <ProductsCatalogueClient categories={categories} products={products} />
        </Suspense>
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
