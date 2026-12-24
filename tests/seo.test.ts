import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { listArticles, listCourses, listProducts, listServices } from "@/data/static-site";
import { normalizeRoutePath, toAbsoluteAssetUrl, toCanonicalUrl } from "@/lib/seo/canonical";
import { SEO_CONFIG } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SEO_REDIRECTS } from "@/lib/seo/redirects";
import {
  articleSchema,
  courseSchema,
  founderPersonSchema,
  organizationSchema,
  productSchema,
  serializeJsonLd,
  serviceSchema,
  websiteSchema,
} from "@/lib/seo/structured-data";

describe("SEO & GEO Architecture", () => {
  it("normalizes canonical URLs consistently with trailing slashes and strips query/hash", () => {
    expect(normalizeRoutePath("/")).toBe("/");
    expect(normalizeRoutePath("/services")).toBe("/services/");
    expect(normalizeRoutePath("/services/?utm_source=test#top")).toBe("/services/");
    expect(toCanonicalUrl("/about")).toBe(`${SEO_CONFIG.siteUrl}/about/`);
    expect(toAbsoluteAssetUrl("/images/vastu-directional-compass.jpg")).toBe(
      `${SEO_CONFIG.siteUrl}/images/vastu-directional-compass.jpg`
    );
  });

  it("prevents duplicate brand suffixes and attaches complete OpenGraph/Twitter metadata", () => {
    const withBrand = buildPageMetadata({
      title: "Vastu Consultant in Kanpur | Natural Vastu",
      description: "Test description for Natural Vastu.",
      path: "/",
    });
    expect(withBrand.title).toEqual({ absolute: "Vastu Consultant in Kanpur | Natural Vastu" });
    expect(withBrand.openGraph?.url).toBe(`${SEO_CONFIG.siteUrl}/`);
    expect(withBrand.alternates?.canonical).toBe(`${SEO_CONFIG.siteUrl}/`);

    const noIndexPage = buildPageMetadata({
      title: "Private Preview",
      description: "Not for indexing.",
      path: "/preview",
      noIndex: true,
    });
    expect(noIndexPage.robots).toEqual({ index: false, follow: false });
  });

  it("generates a valid XML sitemap with canonical URLs and no admin/draft leaks", () => {
    const entries = sitemap();
    expect(entries.length).toBeGreaterThanOrEqual(30);

    const urls = entries.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toContain(`${SEO_CONFIG.siteUrl}/expertise/`);
    for (const entry of entries) {
      expect(entry.url.startsWith(SEO_CONFIG.siteUrl)).toBe(true);
      expect(entry.url.endsWith("/")).toBe(true);
      expect(entry.url).not.toContain("/admin");
      expect(entry.url).not.toContain("/api");
      expect(entry.url).not.toContain("localhost");
    }
  });

  it("configures robots.txt cleanly without blocking static rendering resources", () => {
    const config = robots();
    expect(config.sitemap).toBe(`${SEO_CONFIG.siteUrl}/sitemap.xml`);
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    expect(rules[0]?.allow).toBe("/");
    expect(rules[0]?.disallow).toEqual(["/api/", "/admin/"]);
  });

  it("safely serializes JSON-LD and connects core entity schemas", () => {
    const injected = serializeJsonLd({ text: "</script><script>alert(1)</script>" });
    expect(injected).not.toContain("</script>");
    expect(injected).toContain("\\u003c/script\\u003e");

    const org = organizationSchema();
    const site = websiteSchema();
    const founder = founderPersonSchema();
    expect(org["@id"]).toBe(SEO_CONFIG.ids.organization);
    expect(site.publisher).toEqual({ "@id": SEO_CONFIG.ids.organization });
    expect(founder.worksFor).toEqual({ "@id": SEO_CONFIG.ids.organization });

    const service = listServices()[0]!;
    expect(serviceSchema(service)["@type"]).toBe("Service");

    const product = listProducts()[0]!;
    expect(productSchema(product)["@type"]).toBe("Product");

    const course = listCourses()[0]!;
    expect(courseSchema(course)["@type"]).toBe("Course");

    const article = listArticles()[0]!;
    expect(articleSchema(article)["@type"]).toBe("Article");
  });

  it("maintains loop-free redirects and static llms.txt + security headers", () => {
    const destinations = new Set(SEO_REDIRECTS.map((r) => r.destination));
    for (const rule of SEO_REDIRECTS) {
      expect(destinations.has(rule.source)).toBe(false);
    }

    const llms = fs.readFileSync(path.resolve("public/llms.txt"), "utf8");
    expect(llms).toContain("Natural Vastu");
    expect(llms).toContain("Ajay Gaurh");
    expect(llms).toContain("Kanpur");

    const headers = fs.readFileSync(path.resolve("public/_headers"), "utf8");
    expect(headers).toContain("X-Content-Type-Options: nosniff");

    const redirects = fs.readFileSync(path.resolve("public/_redirects"), "utf8");
    expect(redirects).toContain("/consultation /book-consultation/ 301");
  });
});
