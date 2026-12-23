import Link from "next/link";
import { ProductDrawing } from "@/components/illustrations/ProductDrawing";
import { LinkCue } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import type { ProductRecord } from "@/types/database";
import { cn } from "@/lib/utils";

export function formatPrice(product: ProductRecord): string | null {
  return product.show_price && product.optional_price !== null
    ? `₹${product.optional_price.toLocaleString("en-IN")}`
    : null;
}

/** Ruled product columns. A line drawing stands in until a genuine product photograph is assigned. */
export function ProductList({ products }: { products: ProductRecord[] }) {
  return (
    <ul
      className={cn(
        "grid border-y border-line max-md:divide-y max-md:divide-line md:divide-x md:divide-line",
        products.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
      )}
    >
      {products.map((product) => (
        <li key={product.id} className="md:px-6 md:first:pl-0 md:last:pr-0 lg:px-8 lg:first:pl-0 lg:last:pr-0">
          <Link href={`/products/${product.slug}`} className="group flex h-full flex-col py-6 md:py-8">
            {product.image_url ? (
              <Photo
                src={product.image_url}
                alt={product.name}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="mb-6 aspect-[4/3]"
              />
            ) : (
              <ProductDrawing category={product.category_slug} className="mb-6 h-40 self-start text-teal" />
            )}
            <p className="type-caption text-muted">{product.category_name}</p>
            <h3 className="type-item mt-1 transition-colors group-hover:text-teal">{product.name}</h3>
            <p className="type-small mt-2 mb-6 max-w-[48ch] text-muted">{product.short_description}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <LinkCue>View details</LinkCue>
              <span className="type-caption text-muted">
                {formatPrice(product) ?? "Price on enquiry"}
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
