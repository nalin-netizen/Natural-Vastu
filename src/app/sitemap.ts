import type { MetadataRoute } from "next";
import { toCanonicalUrl } from "@/lib/seo/canonical";
import {
  listArticles,
  listCaseStudies,
  listCourses,
  listProducts,
  listPropertySegments,
  listServices,
} from "@/data/static-site";

export const dynamic = "force-static";

const SITE_LASTMOD = new Date("2026-12-23T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/about",
    "/about/ajay-gaurh",
    "/services",
    "/expertise",
    "/astrology",
    "/products",
    "/courses",
    "/insights",
    "/case-studies",
    "/book-consultation",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms-and-conditions",
    "/disclaimer",
  ].map((route) => ({
    url: toCanonicalUrl(route),
    lastModified: SITE_LASTMOD,
  }));

  const dynamicEntries: MetadataRoute.Sitemap = [
    ...listServices().map((s) => ({
      url: toCanonicalUrl(`/services/${s.slug}`),
      lastModified: new Date(s.updated_at || s.created_at),
    })),
    ...listPropertySegments().map((s) => ({
      url: toCanonicalUrl(`/spaces/${s.slug}`),
      lastModified: new Date(s.updated_at || s.created_at),
    })),
    ...listProducts().map((p) => ({
      url: toCanonicalUrl(`/products/${p.slug}`),
      lastModified: new Date(p.updated_at || p.created_at),
    })),
    ...listCourses().map((c) => ({
      url: toCanonicalUrl(`/courses/${c.slug}`),
      lastModified: new Date(c.updated_at || c.created_at),
    })),
    ...listArticles().map((a) => ({
      url: toCanonicalUrl(`/insights/${a.slug}`),
      lastModified: new Date(a.updated_at || a.published_at || a.created_at),
    })),
    ...listCaseStudies().map((c) => ({
      url: toCanonicalUrl(`/case-studies/${c.slug}`),
      lastModified: new Date(c.updated_at || c.created_at),
    })),
  ];

  return [...staticRoutes, ...dynamicEntries];
}
