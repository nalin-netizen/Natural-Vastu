import { describe, expect, it } from "vitest";
import {
  getServiceBySlug,
  getWebsiteSettings,
  listArticles,
  listCaseStudies,
  listCourses,
  listFaqs,
  listProducts,
  listPropertySegments,
  listServices,
  listTestimonials,
} from "@/lib/db/repository";

describe("Repository & Seed Integrity (Local SQLite)", () => {
  it("loads centralized Kanpur company settings without hardcoding", async () => {
    const settings = await getWebsiteSettings();
    expect(settings.company_name).toBe("Natural Vastu");
    expect(settings.founder_name).toBe("Ajay Gaurh");
    expect(settings.city).toBe("Kanpur");
    expect(settings.email_official).toBe("naturalvastu@gmail.com");
    expect(settings.founder_photo_approved).toBe(false);
  });

  it("seeds all 5 core services and client-provided subcategories", async () => {
    const services = await listServices(false);
    expect(services.length).toBe(5);
    const vastuVisit = await getServiceBySlug("vastu-visit");
    expect(vastuVisit?.subcategories?.length).toBe(6);
  });

  it("seeds all 4 property segments, products, courses, articles, and FAQs", async () => {
    const [segments, products, courses, articles, faqs] = await Promise.all([
      listPropertySegments(false),
      listProducts({ includeDrafts: false }),
      listCourses(false),
      listArticles({ includeDrafts: false }),
      listFaqs(false),
    ]);
    expect(segments.length).toBe(4);
    expect(products.length).toBeGreaterThanOrEqual(3);
    expect(courses.length).toBeGreaterThanOrEqual(2);
    expect(articles.length).toBe(3);
    expect(faqs.length).toBeGreaterThanOrEqual(6);
  });

  it("keeps unapproved case studies and testimonials hidden publicly", async () => {
    const [caseStudies, testimonials] = await Promise.all([
      listCaseStudies(false),
      listTestimonials(false),
    ]);
    expect(caseStudies.length).toBe(0);
    expect(testimonials.length).toBe(0);
  });
});
