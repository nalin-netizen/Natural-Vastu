import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { ProductRecord } from "@/types/database";

export function formatPrice(product: ProductRecord): string | null {
  return product.show_price && product.optional_price !== null
    ? `₹${product.optional_price.toLocaleString("en-IN")}`
    : null;
}

/** Refined minimal catalogue list. Photographs appear only when verified imagery is assigned. */
export function ProductList({ products }: { products: ProductRecord[] }) {
  return (
    <ul className="grid gap-8 md:grid-cols-3">
      {products.map((product) => (
        <li
          key={product.id}
          className="group flex flex-col border border-line bg-white transition-colors hover:border-teal"
        >
          <Link href={`/products/${product.slug}`} className="flex flex-1 flex-col p-6">
            {product.image_url && (
              <Photo
                src={product.image_url}
                alt={product.name}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="mb-5 aspect-[4/3]"
                imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
            )}
            <p className="eyebrow text-teal">{product.category_name}</p>
            <h3 className="type-item mt-2 transition-colors group-hover:text-teal">
              {product.name}
            </h3>
            <p className="type-small mt-2 flex-1 text-muted">{product.short_description}</p>
            <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-teal">
              <span>{formatPrice(product) ?? "Available on enquiry"}</span>
              <span className="inline-flex items-center gap-1.5">
                Details
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
