export type PublicationStatus = "draft" | "published";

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

export interface SeoMetaFields {
  seo_title?: string;
  seo_description?: string;
  focus_keyword?: string;
  secondary_keywords?: string[];
  search_intent?: "informational" | "commercial" | "local" | "transactional" | "navigational";
  canonical_url?: string;
  og_image?: string;
  robots_index?: boolean;
  robots_follow?: boolean;
}

export interface ServiceRecord extends SeoMetaFields {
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

export interface PropertySegment extends SeoMetaFields {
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

export interface ProductRecord extends SeoMetaFields {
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

export interface CourseRecord extends SeoMetaFields {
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

export interface ArticleRecord extends SeoMetaFields {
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
