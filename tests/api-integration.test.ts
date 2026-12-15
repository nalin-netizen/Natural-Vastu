import { describe, expect, it } from "vitest";
import {
  createConsultation,
  createCourseEnquiry,
  createProductEnquiry,
  getConsultationDetail,
  getDashboardMetrics,
  listConsultations,
} from "@/lib/db/repository";
import { generateReferenceCode } from "@/lib/security/rate-limit";

describe("End-to-End Consultation & Enquiry Persistence", () => {
  it("persists a consultation enquiry with status history and updates dashboard metrics", async () => {
    const beforeMetrics = await getDashboardMetrics();
    const ref = generateReferenceCode("NV");

    const created = await createConsultation({
      reference_code: ref,
      full_name: "QA Verification Client",
      mobile_number: "+91 9876543210",
      email: "qa@example.com",
      city: "Kanpur",
      property_type: "Residential",
      required_service: "Vastu Visit",
      description: "Automated integration test checking SQLite persistence and status history.",
      preferred_date: null,
      preferred_mode: "On-site Visit",
      source_page: "/book-consultation",
      ip_hash: "qa-test-hash",
    });

    expect(created.reference_code).toBe(ref);
    expect(created.status).toBe("New");

    const detail = await getConsultationDetail(created.id);
    expect(detail.consultation?.id).toBe(created.id);
    expect(detail.history.length).toBeGreaterThanOrEqual(1);
    expect(detail.history[0]?.new_status).toBe("New");

    const list = await listConsultations({ search: ref });
    expect(list.some((item) => item.id === created.id)).toBe(true);

    const prodRef = generateReferenceCode("NV-P");
    const prodEnq = await createProductEnquiry({
      reference_code: prodRef,
      product_id: null,
      product_name: "Brass & Crystal Vastu Pyramid",
      full_name: "QA Product Client",
      mobile_number: "+91 9876500001",
      email: null,
      city: "Kanpur",
      quantity: 1,
      message: "Enquiry test",
    });
    expect(prodEnq.reference_code).toBe(prodRef);

    const courseRef = generateReferenceCode("NV-C");
    const courseEnq = await createCourseEnquiry({
      reference_code: courseRef,
      course_id: null,
      course_title: "Foundations of Vedic & Practical Vastu",
      full_name: "QA Course Applicant",
      mobile_number: "+91 9876500002",
      email: null,
      city: "Kanpur",
      background_notes: "Interested in upcoming mentorship",
    });
    expect(courseEnq.reference_code).toBe(courseRef);

    const afterMetrics = await getDashboardMetrics();
    expect(afterMetrics.totalEnquiries).toBeGreaterThanOrEqual(
      beforeMetrics.totalEnquiries + 3
    );
  });
});
