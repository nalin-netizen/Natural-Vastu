export type PublicationStatus = "draft" | "published";

export type AdminRole = "super_admin" | "admin" | "editor" | "staff";

export type ConsultationStatus =
  | "New"
  | "Contacted"
  | "Scheduled"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export type ProductEnquiryStatus = "New" | "Contacted" | "Completed" | "Cancelled";

export type CourseEnquiryStatus = "New" | "Contacted" | "Enrolled" | "Cancelled";

export interface AdminProfile {
  id: string;
  email: string;
  full_name: string;
  role: AdminRole;
  is_active: boolean;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface WebsiteSettings {
  id: string;
  site_key: string;
  company_name: string;
  company_tagline: string;
  founder_name: string;
  founder_qualification: string;
  founder_profession: string;
  experience_years_label: string;
  journey_start_year: number;
  address_line: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  phone_primary: string;
  phone_secondary: string;
  email_official: string;
  facebook_url: string;
  instagram_url: string;
  twitter_url: string;
  logo_url: string;
  logo_transparent_url: string;
  favicon_url: string;
  hero_eyebrow: string;
  hero_headline_prefix: string;
  hero_headline_accent: string;
  hero_headline_suffix: string;
  hero_description: string;
  hero_credibility_line: string;
  hero_primary_cta_label: string;
  hero_secondary_cta_label: string;
  hero_image_url: string;
  founder_photo_url: string | null;
  founder_photo_approved: boolean;
  show_case_studies: boolean;
  show_testimonials: boolean;
  show_products_on_home: boolean;
  show_courses_on_home: boolean;
  notification_email: string;
  email_notifications_enabled: boolean;
  default_seo_title: string;
  default_seo_description: string;
  created_at: string;
  updated_at: string;
}

export interface PageRecord {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  hero_image_url: string | null;
  content: Record<string, unknown>;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface PageSection {
  id: string;
  page_id: string;
  section_key: string;
  eyebrow: string | null;
  heading: string | null;
  subheading: string | null;
  body: string | null;
  cta_label: string | null;
  cta_href: string | null;
  image_url: string | null;
  payload: Record<string, unknown>;
  sort_order: number;
  is_visible: boolean;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface ServiceSubcategory {
  id: string;
  service_id: string;
  title: string;
  slug: string;
  description: string | null;
  sort_order: number;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface ServiceRecord {
  id: string;
  number_label: string;
  slug: string;
  title: string;
  short_description: string;
  overview: string;
  intended_audience: string | null;
  consultation_scope: string | null;
  approach_notes: string | null;
  image_url: string;
  sort_order: number;
  is_featured: boolean;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
  subcategories?: ServiceSubcategory[];
}

export interface PropertySegment {
  id: string;
  slug: string;
  title: string;
  short_title: string;
  summary: string;
  requirements_overview: string;
  consultation_scope: string;
  image_url: string;
  sort_order: number;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface ConsultationRecord {
  id: string;
  reference_code: string;
  full_name: string;
  mobile_number: string;
  email: string | null;
  city: string;
  property_type: string;
  required_service: string;
  description: string;
  preferred_date: string | null;
  preferred_mode: string | null;
  privacy_consent: boolean;
  status: ConsultationStatus;
  scheduled_for: string | null;
  follow_up_date: string | null;
  source_page: string | null;
  created_at: string;
  updated_at: string;
}

export interface ConsultationAttachment {
  id: string;
  consultation_id: string;
  attachment_kind: "floor_plan" | "property_photo" | "other";
  file_name: string;
  storage_path: string;
  mime_type: string;
  file_size_bytes: number;
  created_at: string;
}

export interface ConsultationStatusHistory {
  id: string;
  consultation_id: string;
  previous_status: string | null;
  new_status: string;
  changed_by: string | null;
  note: string | null;
  created_at: string;
}

export interface ConsultationNote {
  id: string;
  consultation_id: string;
  author_id: string | null;
  author_name: string;
  note: string;
  created_at: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface ProductRecord {
  id: string;
  category_id: string | null;
  category_name?: string;
  category_slug?: string;
  slug: string;
  name: string;
  short_description: string;
  full_description: string;
  usage_guidance: string | null;
  material_details: string | null;
  image_url: string | null;
  gallery_urls: string[];
  optional_price: number | null;
  show_price: boolean;
  is_featured: boolean;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface ProductEnquiryRecord {
  id: string;
  reference_code: string;
  product_id: string | null;
  product_name: string;
  full_name: string;
  mobile_number: string;
  email: string | null;
  city: string;
  quantity: number;
  message: string | null;
  privacy_consent: boolean;
  status: ProductEnquiryStatus;
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface CourseRecord {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  curriculum_overview: string;
  mode_of_learning: string | null;
  duration: string | null;
  approved_schedule: string | null;
  approved_fee: string | null;
  show_schedule: boolean;
  show_fee: boolean;
  image_url: string;
  is_featured: boolean;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface CourseEnquiryRecord {
  id: string;
  reference_code: string;
  course_id: string | null;
  course_title: string;
  full_name: string;
  mobile_number: string;
  email: string | null;
  city: string;
  background_notes: string | null;
  privacy_consent: boolean;
  status: CourseEnquiryStatus;
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ArticleCategory {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface ArticleRecord {
  id: string;
  category_id: string | null;
  category_name?: string;
  category_slug?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image_url: string;
  author_name: string;
  reading_time_minutes: number;
  published_at: string | null;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface CaseStudyRecord {
  id: string;
  slug: string;
  title: string;
  property_segment: string;
  location: string | null;
  summary: string;
  challenge: string;
  consultation_approach: string;
  remedies_applied: string;
  cover_image_url: string | null;
  client_approved: boolean;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface TestimonialRecord {
  id: string;
  client_name: string;
  city: string | null;
  property_type: string | null;
  quote: string;
  client_approved: boolean;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface FaqRecord {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  is_featured_home: boolean;
  status: PublicationStatus;
  created_at: string;
  updated_at: string;
}

export interface MediaAssetRecord {
  id: string;
  file_name: string;
  url: string;
  storage_path: string | null;
  mime_type: string;
  file_size_bytes: number;
  width: number | null;
  height: number | null;
  alt_text: string;
  caption: string | null;
  folder: string;
  is_client_approved: boolean;
  created_at: string;
  updated_at: string;
}

export interface SeoMetadataRecord {
  id: string;
  route_path: string;
  title: string;
  meta_description: string;
  canonical_url: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image_url: string | null;
  schema_type: string | null;
  noindex: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuditLogRecord {
  id: string;
  actor_id: string | null;
  actor_email: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details: Record<string, unknown>;
  ip_address: string | null;
  created_at: string;
}

export interface DashboardMetrics {
  totalEnquiries: number;
  newEnquiries: number;
  scheduledConsultations: number;
  completedConsultations: number;
  productEnquiries: number;
  courseEnquiries: number;
  publishedArticles: number;
  activeServices: number;
  recentConsultations: ConsultationRecord[];
  recentActivity: AuditLogRecord[];
}
