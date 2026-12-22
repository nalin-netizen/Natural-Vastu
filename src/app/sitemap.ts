import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import {
  listArticles,
  listCaseStudies,
  listCourses,
  listProducts,
  listPropertySegments,
  listServices,
} from "@/data/static-site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {

  const staticRoutes = [
    "",
    "/about",
    "/about/ajay-gaurh",
    "/services",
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
  ];

  const dynamicPaths = [
    ...listServices().map((s) => `/services/${s.slug}`),
    ...listPropertySegments().map((s) => `/spaces/${s.slug}`),
    ...listProducts().map((p) => `/products/${p.slug}`),
    ...listCourses().map((c) => `/courses/${c.slug}`),
    ...listArticles().map((a) => `/insights/${a.slug}`),
    ...listCaseStudies().map((c) => `/case-studies/${c.slug}`),
  ];

  const now = new Date("2026-12-22T00:00:00.000Z");
  return [...staticRoutes, ...dynamicPaths].map((route) => ({
    url: `${SITE_URL}${route}/`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
