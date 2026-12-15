import type { MetadataRoute } from "next";
import {
  listArticles,
  listCaseStudies,
  listCourses,
  listProducts,
  listPropertySegments,
  listServices,
} from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes = [
    "",
    "/about",
    "/about/ajay-gaurh",
    "/services",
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
  ];

  const [services, segments, products, courses, articles, caseStudies] =
    await Promise.all([
      listServices(false),
      listPropertySegments(false),
      listProducts({ includeDrafts: false }),
      listCourses(false),
      listArticles({ includeDrafts: false }),
      listCaseStudies(false),
    ]);

  const dynamicPaths = [
    ...services.map((s) => `/services/${s.slug}`),
    ...segments.map((s) => `/spaces/${s.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...courses.map((c) => `/courses/${c.slug}`),
    ...articles.map((a) => `/insights/${a.slug}`),
    ...caseStudies.map((c) => `/case-studies/${c.slug}`),
  ];

  const now = new Date();
  return [...staticRoutes, ...dynamicPaths].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
