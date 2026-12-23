import { z } from "zod";

const phoneRegex = /^[+]?[0-9\s()-]{8,18}$/;

export const consultationCreateSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(120),
  mobile_number: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid phone or mobile number"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().min(2, "Please enter your city").max(100),
  property_type: z.enum([
    "Residential",
    "Commercial",
    "Industrial",
    "Plot & Property",
    "Other",
  ]),
  required_service: z.string().trim().min(2, "Please select a required service").max(120),
  description: z
    .string()
    .trim()
    .min(10, "Please describe your property and requirements (at least 10 characters)")
    .max(3000),
  preferred_date: z.string().trim().optional().or(z.literal("")),
  preferred_mode: z
    .enum(["On-site Visit", "Online / Plan Review", "Either"])
    .optional()
    .or(z.literal("")),
  privacy_consent: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy policy to submit your enquiry" }),
  }),
  website_hp: z.string().max(0).optional(), // honeypot spam check
  submission_token: z.string().max(128).optional(),
  source_page: z.string().max(150).optional(),
});

export const productEnquiryCreateSchema = z.object({
  product_id: z.string().trim().min(1).optional(),
  product_name: z.string().trim().min(2).max(160),
  full_name: z.string().trim().min(2, "Please enter your full name").max(120),
  mobile_number: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid phone number"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().min(2, "Please enter your city").max(100),
  quantity: z.coerce.number().int().min(1).max(100).default(1),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  privacy_consent: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy policy to proceed" }),
  }),
  website_hp: z.string().max(0).optional(),
});

export const courseEnquiryCreateSchema = z.object({
  course_id: z.string().trim().min(1).optional(),
  course_title: z.string().trim().min(2).max(160),
  full_name: z.string().trim().min(2, "Please enter your full name").max(120),
  mobile_number: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid phone number"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().min(2, "Please enter your city").max(100),
  background_notes: z.string().trim().max(2000).optional().or(z.literal("")),
  privacy_consent: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy policy to proceed" }),
  }),
  website_hp: z.string().max(0).optional(),
});

export const contactFormSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(120),
  mobile_number: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid phone number"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().min(2, "Please enter your city").max(100),
  subject: z.string().trim().min(2).max(150).default("General Enquiry"),
  message: z.string().trim().min(10, "Please share a short message").max(2000),
  privacy_consent: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy policy" }),
  }),
  website_hp: z.string().max(0).optional(),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Valid email address required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
