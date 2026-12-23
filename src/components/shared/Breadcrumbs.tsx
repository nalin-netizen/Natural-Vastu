import { Fragment } from "react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { toCanonicalUrl } from "@/lib/seo/canonical";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, onDark = false }: { items: BreadcrumbItem[]; onDark?: boolean }) {
  const trail: BreadcrumbItem[] = [{ label: "Home", href: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: toCanonicalUrl(item.href) } : {}),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={cn("type-caption", onDark ? "text-on-teal" : "text-muted")}>
      <JsonLd data={schema} />
      <ol className="flex flex-wrap items-center gap-x-2">
        {trail.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 && <li aria-hidden="true">/</li>}
            <li>
              {item.href ? (
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex min-h-6 items-center underline-offset-4 transition-colors hover:underline",
                    onDark ? "hover:text-white" : "hover:text-teal"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
