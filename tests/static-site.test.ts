import { afterEach, describe, expect, it, vi } from "vitest";
import {
  getArticleBySlug,
  getCourseBySlug,
  getProductBySlug,
  getPropertySegmentBySlug,
  getServiceBySlug,
  getWebsiteSettings,
  listArticleCategories,
  listArticles,
  listCaseStudies,
  listCourses,
  listFaqs,
  listProductCategories,
  listProducts,
  listPropertySegments,
  listServices,
  listTestimonials,
} from "@/data/static-site";
import {
  EXPERTISE_AREAS,
  PHOTO_GEMSTONE_STEPS,
  SEVEN_CHAKRAS,
  SPACE_ENERGY_VASTU,
} from "@/data/energy-vastu-expertise";
import { SERVICE_DEEP_DETAILS } from "@/data/vastu-service-details";
import {
  buildEnquiryMailto,
  buildEnquiryWhatsapp,
  dispatchStaticEnquiry,
  generateStaticReferenceCode,
} from "@/lib/static-enquiry";

describe("Static Site Content Integrity", () => {
  it("provides centralized verified Natural Vastu settings", () => {
    const settings = getWebsiteSettings();
    expect(settings.company_name).toBe("Natural Vastu");
    expect(settings.founder_name).toBe("Ajay Gaurh");
    expect(settings.journey_start_year).toBe(2005);
    expect(settings.email_official).toBe("naturalvastu@gmail.com");
  });

  it("exposes all published services, property segments, products, courses, insights, and FAQs", () => {
    const services = listServices();
    expect(services.map((s) => s.number_label)).toEqual(["01", "02", "03", "04", "05", "06"]);
    for (const s of services) {
      expect(getServiceBySlug(s.slug)?.id).toBe(s.id);
      expect(SERVICE_DEEP_DETAILS[s.slug]).toBeDefined();
    }

    const segments = listPropertySegments();
    expect(segments).toHaveLength(4);
    for (const seg of segments) {
      expect(getPropertySegmentBySlug(seg.slug)?.id).toBe(seg.id);
      const profile = SPACE_ENERGY_VASTU[seg.slug];
      expect(profile).toBeDefined();
      expect(profile?.fiveSteps).toHaveLength(5);
    }

    expect(EXPERTISE_AREAS).toHaveLength(11);
    expect(SEVEN_CHAKRAS).toHaveLength(7);
    expect(PHOTO_GEMSTONE_STEPS).toHaveLength(5);

    expect(listProductCategories()).toHaveLength(6);
    const products = listProducts();
    expect(products).toHaveLength(3);
    for (const p of products) {
      expect(getProductBySlug(p.slug)?.id).toBe(p.id);
    }

    const courses = listCourses();
    expect(courses).toHaveLength(2);
    for (const c of courses) {
      expect(getCourseBySlug(c.slug)?.id).toBe(c.id);
    }

    expect(listArticleCategories()).toHaveLength(3);
    const articles = listArticles();
    expect(articles).toHaveLength(3);
    for (const a of articles) {
      expect(getArticleBySlug(a.slug)?.id).toBe(a.id);
    }

    expect(listFaqs()).toHaveLength(10);
    expect(listCaseStudies()).toEqual([]);
    expect(listTestimonials()).toEqual([]);
  });

  it("filters static products cleanly by category and search term", () => {
    expect(listProducts({ categorySlug: "vastu-yantra" })).toHaveLength(1);
    expect(listProducts({ search: "pyramid" })).toHaveLength(1);
    expect(listProducts({ search: "non-existent-item-xyz" })).toHaveLength(0);
  });

  it("generates static reference codes and mailto links", () => {
    const ref = generateStaticReferenceCode("NV");
    expect(ref).toMatch(/^NV-\d{8}-[A-Z0-9]{4}$/);

    const mailto = buildEnquiryMailto("Consultation Test", ["Line 1", "", "Line 2"]);
    expect(mailto).toContain("mailto:naturalvastu@gmail.com");
    expect(mailto).toContain(encodeURIComponent("Consultation Test"));
  });
});

describe("Enquiry delivery", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("never reports an enquiry as sent when no endpoint is configured", async () => {
    expect(await dispatchStaticEnquiry({ type: "contact" }, "")).toEqual({
      status: "not-configured",
    });
  });

  it("reports sent only when the endpoint accepts the enquiry", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({ ok: true }).mockResolvedValueOnce({ ok: false });
    vi.stubGlobal("fetch", fetchMock);
    const send = () => dispatchStaticEnquiry({ type: "contact" }, "https://forms.test/enquiry");

    expect((await send()).status).toBe("sent");
    expect((await send()).status).toBe("failed");
    fetchMock.mockRejectedValueOnce(new TypeError("offline"));
    expect((await send()).status).toBe("failed");
  });

  it("puts the enquiry in the WhatsApp message", () => {
    const href = buildEnquiryWhatsapp("Subject", ["Name: A & B"]);
    expect(href.startsWith("https://wa.me/917388733717?text=")).toBe(true);
    expect(decodeURIComponent(href)).toContain("Name: A & B");
  });
});
