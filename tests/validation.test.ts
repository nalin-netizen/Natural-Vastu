import { describe, expect, it } from "vitest";
import {
  adminLoginSchema,
  consultationCreateSchema,
  courseEnquiryCreateSchema,
  productEnquiryCreateSchema,
} from "@/lib/validation/schemas";

describe("Validation Schemas", () => {
  it("accepts a valid consultation booking payload", () => {
    const result = consultationCreateSchema.safeParse({
      full_name: "Rohan Sharma",
      mobile_number: "+91 9876543210",
      email: "rohan@example.com",
      city: "Kanpur",
      property_type: "Residential",
      required_service: "Vastu Visit",
      description: "Looking for an on-site Vastu evaluation for our 3BHK flat.",
      privacy_consent: true,
    });
    expect(result.success).toBe(true);
  });

  it("rejects consultation submission without privacy consent or valid phone", () => {
    const result = consultationCreateSchema.safeParse({
      full_name: "Rohan",
      mobile_number: "123",
      city: "Kanpur",
      property_type: "Residential",
      required_service: "Vastu Visit",
      description: "Short note",
      privacy_consent: false,
    });
    expect(result.success).toBe(false);
  });

  it("rejects honeypot-filled submissions", () => {
    const result = consultationCreateSchema.safeParse({
      full_name: "Bot User",
      mobile_number: "+91 9876543210",
      city: "Kanpur",
      property_type: "Residential",
      required_service: "Vastu Visit",
      description: "Automated spam submission description text",
      privacy_consent: true,
      website_hp: "http://spam.example",
    });
    expect(result.success).toBe(false);
  });

  it("validates product and course enquiries", () => {
    expect(
      productEnquiryCreateSchema.safeParse({
        product_name: "Brass & Crystal Vastu Pyramid",
        full_name: "Ananya Verma",
        mobile_number: "9876543210",
        city: "Lucknow",
        quantity: 2,
        privacy_consent: true,
      }).success
    ).toBe(true);

    expect(
      courseEnquiryCreateSchema.safeParse({
        course_title: "Foundations of Vedic & Practical Vastu",
        full_name: "Vikram Singh",
        mobile_number: "+91 9811122233",
        city: "Kanpur",
        privacy_consent: true,
      }).success
    ).toBe(true);
  });

  it("enforces admin login password length and email format", () => {
    expect(
      adminLoginSchema.safeParse({
        email: "not-an-email",
        password: "short",
      }).success
    ).toBe(false);
  });
});
