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

export const consultationUpdateSchema = z.object({
  status: z
    .enum(["New", "Contacted", "Scheduled", "In Progress", "Completed", "Cancelled"])
    .optional(),
  scheduled_for: z.string().nullable().optional(),
  follow_up_date: z.string().nullable().optional(),
  note: z.string().trim().max(2000).optional(),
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

export const serviceUpsertSchema = z.object({
  id: z.string().optional(),
  number_label: z.string().trim().min(1).max(10),
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(120),
  short_description: z.string().trim().min(5).max(300),
  overview: z.string().trim().min(10).max(5000),
  intended_audience: z.string().trim().max(2000).nullable().optional(),
  consultation_scope: z.string().trim().max(2000).nullable().optional(),
  approach_notes: z.string().trim().max(2000).nullable().optional(),
  image_url: z.string().trim().min(1),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
  is_featured: z.boolean().default(true),
  status: z.enum(["draft", "published"]).default("draft"),
});

export const productUpsertSchema = z.object({
  id: z.string().optional(),
  category_id: z.string().nullable().optional(),
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(2).max(160),
  short_description: z.string().trim().min(5).max(400),
  full_description: z.string().trim().min(10).max(5000),
  usage_guidance: z.string().trim().max(2000).nullable().optional(),
  material_details: z.string().trim().max(1000).nullable().optional(),
  image_url: z.string().trim().min(1),
  optional_price: z.coerce.number().nonnegative().nullable().optional(),
  show_price: z.boolean().default(false),
  is_featured: z.boolean().default(true),
  status: z.enum(["draft", "published"]).default("draft"),
});

export const courseUpsertSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(160),
  short_description: z.string().trim().min(5).max(400),
  curriculum_overview: z.string().trim().min(10).max(5000),
  mode_of_learning: z.string().trim().max(200).nullable().optional(),
  duration: z.string().trim().max(200).nullable().optional(),
  approved_schedule: z.string().trim().max(300).nullable().optional(),
  approved_fee: z.string().trim().max(200).nullable().optional(),
  show_schedule: z.boolean().default(false),
  show_fee: z.boolean().default(false),
  image_url: z.string().trim().min(1),
  is_featured: z.boolean().default(true),
  status: z.enum(["draft", "published"]).default("draft"),
});

export const articleUpsertSchema = z.object({
  id: z.string().optional(),
  category_id: z.string().nullable().optional(),
  slug: z.string().trim().min(2).max(140).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(3).max(200),
  excerpt: z.string().trim().min(10).max(500),
  content: z.string().trim().min(20).max(30000),
  cover_image_url: z.string().trim().min(1),
  author_name: z.string().trim().min(2).max(100).default("Ajay Gaurh"),
  reading_time_minutes: z.coerce.number().int().min(1).max(60).default(4),
  status: z.enum(["draft", "published"]).default("draft"),
});

export const websiteSettingsUpdateSchema = z.object({
  company_name: z.string().trim().min(2).max(120),
  company_tagline: z.string().trim().min(2).max(180),
  founder_name: z.string().trim().min(2).max(120),
  founder_qualification: z.string().trim().min(2).max(160),
  founder_profession: z.string().trim().min(2).max(160),
  experience_years_label: z.string().trim().min(1).max(20),
  journey_start_year: z.coerce.number().int().min(1950).max(2030),
  address_line: z.string().trim().min(5).max(300),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100),
  postal_code: z.string().trim().min(3).max(20),
  country: z.string().trim().min(2).max(100),
  phone_primary: z.string().trim().min(6).max(30),
  phone_secondary: z.string().trim().min(6).max(30),
  email_official: z.string().trim().email(),
  facebook_url: z.string().trim().url().or(z.literal("")),
  instagram_url: z.string().trim().url().or(z.literal("")),
  twitter_url: z.string().trim().url().or(z.literal("")),
  logo_url: z.string().trim().min(1),
  logo_transparent_url: z.string().trim().min(1),
  favicon_url: z.string().trim().min(1),
  hero_eyebrow: z.string().trim().min(2).max(100),
  hero_headline_prefix: z.string().trim().min(1).max(80),
  hero_headline_accent: z.string().trim().min(1).max(80),
  hero_headline_suffix: z.string().trim().min(1).max(80),
  hero_description: z.string().trim().min(10).max(500),
  hero_credibility_line: z.string().trim().min(5).max(200),
  hero_primary_cta_label: z.string().trim().min(2).max(60),
  hero_secondary_cta_label: z.string().trim().min(2).max(60),
  hero_image_url: z.string().trim().min(1),
  founder_photo_url: z.string().trim().nullable().optional(),
  founder_photo_approved: z.boolean().default(false),
  show_case_studies: z.boolean().default(true),
  show_testimonials: z.boolean().default(true),
  show_products_on_home: z.boolean().default(true),
  show_courses_on_home: z.boolean().default(true),
  notification_email: z.string().trim().email(),
  email_notifications_enabled: z.boolean().default(true),
  default_seo_title: z.string().trim().min(5).max(180),
  default_seo_description: z.string().trim().min(10).max(320),
});

export const MAX_ATTACHMENT_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const ALLOWED_ATTACHMENT_MIMES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export const MAX_MEDIA_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_MEDIA_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/svg+xml",
]);
