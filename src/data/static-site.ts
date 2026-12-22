import type {
  ArticleCategory,
  ArticleRecord,
  CaseStudyRecord,
  CourseRecord,
  FaqRecord,
  ProductCategory,
  ProductRecord,
  PropertySegment,
  ServiceRecord,
  TestimonialRecord,
  WebsiteSettings,
} from "@/types/database";

const BASE_TIMESTAMP = "2026-01-01T00:00:00.000Z";

export const WEBSITE_SETTINGS: WebsiteSettings = {
  id: "default-settings",
  site_key: "default",
  company_name: "Natural Vastu",
  company_tagline: "VASTU & ASTROLOGY CONSULTANCY",
  founder_name: "Ajay Gaurh",
  founder_qualification: "MCA, Computer Engineer",
  founder_profession: "Astrologer and Vastu Consultant",
  experience_years_label: "18+",
  journey_start_year: 2005,
  address_line: "110/14, 80 Feet Road, Ashok Nagar",
  city: "Kanpur",
  state: "Uttar Pradesh",
  postal_code: "208012",
  country: "India",
  phone_primary: "+91 7388733717",
  phone_secondary: "+91 6394727197",
  email_official: "naturalvastu@gmail.com",
  facebook_url: "https://facebook.com/NaturalVastu",
  instagram_url: "https://instagram.com/naturalvastu",
  twitter_url: "https://twitter.com/NaturalVastu",
  logo_url: "/images/natural-vastu-logo.png",
  logo_transparent_url: "/images/r/logo.webp",
  favicon_url: "/images/r/icon.png",
  hero_eyebrow: "Vastu & Astrology Consultancy",
  hero_headline_prefix: "Bringing balance to",
  hero_headline_accent: "the spaces",
  hero_headline_suffix: "we live in.",
  hero_description:
    "Personalized Vastu and Astrology consultancy for homes, businesses and industrial spaces.",
  hero_credibility_line: "Journey into Astrology and Vastu since 2005.",
  hero_primary_cta_label: "Book a Consultation",
  hero_secondary_cta_label: "Explore Services",
  hero_image_url: "/images/service-vastu-visit.jpg",
  founder_photo_url: "/images/founder-ajay-gaurh.jpg",
  founder_photo_approved: true,
  show_case_studies: false,
  show_testimonials: false,
  show_products_on_home: true,
  show_courses_on_home: true,
  notification_email: "naturalvastu@gmail.com",
  email_notifications_enabled: false,
  default_seo_title: "Natural Vastu | Vastu Consultant in Kanpur & Uttar Pradesh",
  default_seo_description:
    "Personalized Vastu guidance for residential, commercial, and industrial spaces by Ajay Gaurh (MCA) in Kanpur, Uttar Pradesh.",
  created_at: BASE_TIMESTAMP,
  updated_at: BASE_TIMESTAMP,
};

function makeSubcategories(serviceId: string, titles: string[]) {
  return titles.map((title, idx) => ({
    id: `${serviceId}-sub-${idx + 1}`,
    service_id: serviceId,
    title,
    slug: title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
    description: null,
    sort_order: idx + 1,
    status: "published" as const,
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  }));
}

export const SERVICES: ServiceRecord[] = [
  {
    id: "svc-vastu-visit",
    number_label: "01",
    slug: "vastu-visit",
    title: "Vastu Visit",
    short_description: "On-site assessment and personalized guidance for your space.",
    overview:
      "Comprehensive on-site evaluation of residential, commercial, industrial, and land properties to study layout proportions, directional alignment, natural light, and spatial flow.",
    intended_audience:
      "Homeowners, architects, business owners, factory operators, and prospective property buyers seeking an in-person assessment.",
    consultation_scope:
      "Directional compass verification, floor plan review, room and functional zone evaluation, entrance analysis, and practical layout recommendations.",
    approach_notes:
      "Every visit is tailored to the existing architectural structure and the practical needs of the occupants or business operations.",
    image_url: "/images/course-vastu-study.jpg",
    sort_order: 1,
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
    subcategories: makeSubcategories("svc-vastu-visit", [
      "Residential Vastu Consultation",
      "Commercial Vastu Consultation",
      "Office and Business Vastu",
      "Factory and Industrial Vastu",
      "Plot and Property Vastu",
      "On-site Vastu Inspection",
    ]),
  },
  {
    id: "svc-vastu-dosh-nivaran",
    number_label: "02",
    slug: "vastu-dosh-nivaran",
    title: "Vastu Dosh Nivaran",
    short_description: "Practical and non-demolition remedy options.",
    overview:
      "Thoughtful Vastu correction solutions designed to address directional and spatial imbalances without structural demolition wherever practical.",
    intended_audience:
      "Occupants of completed homes, apartments, offices, and commercial establishments looking for non-structural remedies.",
    consultation_scope:
      "Identification of directional imbalances, functional zoning adjustments, element balancing, and practical non-demolition remedial steps.",
    approach_notes:
      "Recommendations prioritize practical implementation alongside existing interiors and daily routines.",
    image_url: "/images/insight-remedies.jpg",
    sort_order: 2,
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
    subcategories: makeSubcategories("svc-vastu-dosh-nivaran", [
      "Residential Vastu Dosh Solutions",
      "Commercial Vastu Remedies",
      "Direction-related Vastu Remedies",
      "Energy Imbalance Solutions",
      "Practical Vastu Corrections",
      "Non-demolition Vastu Remedies",
    ]),
  },
  {
    id: "svc-vastu-products",
    number_label: "03",
    slug: "vastu-products",
    title: "Vastu Products",
    short_description: "Yantras, pyramids and strips chosen for your property.",
    overview:
      "Guidance on traditional Vastu yantras, pyramids, strips and correction products, selected on an enquiry basis after considering your layout.",
    intended_audience:
      "Homes, offices, and commercial establishments considering traditional, non-structural Vastu remedies.",
    consultation_scope:
      "Review of the property layout and directional zones, product selection, and placement guidance.",
    approach_notes:
      "Placement depends on the directional evaluation of each floor plan, so products are not recommended as generic kits.",
    image_url: "/images/service-products.jpg",
    sort_order: 3,
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
    subcategories: makeSubcategories("svc-vastu-products", [
      "Vastu Yantra",
      "Pyramids",
      "Vastu Strips",
      "Vastu Correction Products",
      "Energy Balancing Products",
      "Specialized Remedies",
    ]),
  },
  {
    id: "svc-energy-vastu",
    number_label: "04",
    slug: "energy-vastu",
    title: "Energy Vastu",
    short_description: "Traditional space energy assessment and balancing practices.",
    overview:
      "Traditional space energy evaluation and balancing practices focused on promoting calm, clarity, and comfortable living or working environments.",
    intended_audience:
      "Residential households, offices, clinics, and commercial spaces seeking traditional energy alignment.",
    consultation_scope:
      "Space energy assessment, directional flow review, and traditional energy-balancing practices tailored to the property.",
    approach_notes:
      "Conducted in alignment with traditional Vastu principles and practical environmental considerations.",
    image_url: "/images/about-interior.jpg",
    sort_order: 4,
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
    subcategories: makeSubcategories("svc-energy-vastu", [
      "Space Energy Analysis",
      "Energy Balancing",
      "Positive Energy Enhancement",
      "Energy Corrections",
      "Residential and Commercial Energy Solutions",
    ]),
  },
  {
    id: "svc-colour-vastu",
    number_label: "05",
    slug: "colour-vastu",
    title: "Colour Vastu",
    short_description: "Direction-based and room-wise colour guidance.",
    overview:
      "Structured colour selection guidance aligned with room functions and directional attributes for residential and commercial interiors.",
    intended_audience:
      "Families renovating or painting homes, interior designers, and commercial workspace planners.",
    consultation_scope:
      "Direction-wise colour palettes, room-by-room wall and accent recommendations, and harmonious material tone guidance.",
    approach_notes:
      "Balances traditional directional associations with contemporary architectural aesthetics.",
    image_url: "/images/service-colour-vastu.jpg",
    sort_order: 5,
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
    subcategories: makeSubcategories("svc-colour-vastu", [
      "Colour Selection According to Directions",
      "Residential Colour Vastu",
      "Commercial Colour Vastu",
      "Room-wise Colour Recommendations",
      "Direction-based Colour Solutions",
    ]),
  },
  {
    id: "svc-advanced-remedies",
    number_label: "06",
    slug: "advanced-remedies",
    title: "Advanced Remedies",
    short_description: "Customized and specialized Vastu recommendations.",
    overview:
      "Specialized, non-structural Vastu correction techniques customized for complex architectural layouts and specific property requirements.",
    intended_audience:
      "Properties with structural constraints, rented premises, or complex commercial and industrial footprints.",
    consultation_scope:
      "Detailed floor-plan diagnostics, customized remedial planning, and step-by-step implementation guidance.",
    approach_notes:
      "Each solution is prepared individually after reviewing property dimensions, usage patterns, and occupant requirements.",
    image_url: "/images/service-advanced-remedies.jpg",
    sort_order: 6,
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
    subcategories: makeSubcategories("svc-advanced-remedies", [
      "Advanced Vastu Correction Techniques",
      "Customized Vastu Remedies",
      "Non-structural Vastu Solutions",
      "Specialized Energy Remedies",
      "Personalized Vastu Consultation",
    ]),
  },
];

export const PROPERTY_SEGMENTS: PropertySegment[] = [
  {
    id: "seg-residential",
    slug: "residential",
    title: "Residential Vastu",
    short_title: "Residential Vastu",
    summary:
      "Vastu guidance for apartments, independent homes, villas, and residential renovations.",
    requirements_overview:
      "Residential consultations examine main entrances, living areas, kitchens, bedrooms, study zones, water storage, and natural daylight flow.",
    consultation_scope:
      "Floor plan analysis, directional alignment, room-wise functional recommendations, colour guidance, and non-demolition remedies.",
    image_url: "/images/space-residential.jpg",
    sort_order: 1,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "seg-commercial",
    slug: "commercial",
    title: "Commercial Vastu",
    short_title: "Commercial Vastu",
    summary:
      "Thoughtful spatial alignment for offices, retail showrooms, clinics, and business premises.",
    requirements_overview:
      "Commercial assessments address reception placement, leadership cabins, workstations, accounts areas, client seating, and entrance orientation.",
    consultation_scope:
      "Workspace layout evaluation, direction-based desk and cabin planning, colour selection, and practical non-structural remedies.",
    image_url: "/images/hero-commercial.jpg",
    sort_order: 2,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "seg-industrial",
    slug: "industrial",
    title: "Industrial Vastu",
    short_title: "Industrial Vastu",
    summary:
      "Practical Vastu planning for factories, warehouses, manufacturing units, and industrial plants.",
    requirements_overview:
      "Industrial consultations evaluate site entry and dispatch gates, heavy machinery zones, raw material storage, finished goods bays, and administrative blocks.",
    consultation_scope:
      "Site orientation study, zone allocation for production and utilities, workflow alignment, and customized industrial remedies.",
    image_url: "/images/hero-industrial.jpg",
    sort_order: 3,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "seg-plot-property",
    slug: "plot-property",
    title: "Plot & Property Vastu",
    short_title: "Plot & Property Vastu",
    summary:
      "Pre-purchase site evaluation and directional assessment for open plots and upcoming developments.",
    requirements_overview:
      "Plot evaluations consider road alignment, site shape, slope, surrounding context, and suitability for residential or commercial construction.",
    consultation_scope:
      "On-site inspection, compass orientation measurement, pre-construction layout guidance, and site suitability briefing.",
    image_url: "/images/space-plot.jpg",
    sort_order: 4,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "cat-yantra",
    slug: "vastu-yantra",
    name: "Vastu Yantra",
    description:
      "Traditional geometric yantras prepared for directional and spatial balancing.",
    sort_order: 1,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "cat-pyramids",
    slug: "pyramids",
    name: "Pyramids",
    description:
      "Precision-crafted Vastu pyramids used in non-demolition remedial applications.",
    sort_order: 2,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "cat-strips",
    slug: "vastu-strips",
    name: "Vastu Strips",
    description:
      "Metal and directional Vastu strips for targeted non-structural corrections.",
    sort_order: 3,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "cat-correction",
    slug: "vastu-correction-products",
    name: "Vastu Correction Products",
    description:
      "Curated traditional correction tools for residential and commercial spaces.",
    sort_order: 4,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "cat-energy",
    slug: "energy-balancing-products",
    name: "Energy Balancing Products",
    description:
      "Traditional products selected to support calm and balanced space energy.",
    sort_order: 5,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "cat-specialized",
    slug: "specialized-remedies",
    name: "Specialized Remedies",
    description:
      "Property-specific remedy items recommended following individual assessment.",
    sort_order: 6,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
];

// image_url stays null until a genuine photograph of the product is supplied.
export const PRODUCTS: ProductRecord[] = [
  {
    id: "prod-brass-pyramid",
    category_id: "cat-pyramids",
    category_name: "Pyramids",
    category_slug: "pyramids",
    slug: "brass-crystal-vastu-pyramid",
    name: "Brass & Crystal Vastu Pyramid",
    short_description:
      "Precision-crafted brass and natural crystal pyramid for directional and spatial balance.",
    full_description:
      "Used as a traditional non-demolition Vastu remedy element after reviewing directional zones and property layout requirements.",
    usage_guidance:
      "Placement depends on the specific directional evaluation of your residential or commercial floor plan.",
    material_details: "Crafted brass frame with natural clear crystal core.",
    image_url: null,
    gallery_urls: [],
    optional_price: null,
    show_price: false,
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "prod-directional-strips",
    category_id: "cat-strips",
    category_name: "Vastu Strips",
    category_slug: "vastu-strips",
    slug: "directional-vastu-metal-strips",
    name: "Directional Vastu Correction Strips",
    short_description:
      "Non-structural metal correction strips used for entrance and zone balancing.",
    full_description:
      "Traditional Vastu strips selected for targeted directional balancing without structural modification to floors or walls.",
    usage_guidance:
      "Recommended for use under qualified consultant guidance based on compass orientation.",
    material_details: "Brass, copper, and stainless alloy variants.",
    image_url: null,
    gallery_urls: [],
    optional_price: null,
    show_price: false,
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "prod-copper-yantra",
    category_id: "cat-yantra",
    category_name: "Vastu Yantra",
    category_slug: "vastu-yantra",
    slug: "copper-vastu-yantra-plate",
    name: "Traditional Copper Vastu Yantra",
    short_description:
      "Etched copper geometric yantra for residential and workplace directional alignment.",
    full_description:
      "A traditional Vastu yantra prepared for residential homes, offices, and commercial establishments seeking structured directional remedies.",
    usage_guidance: "Installed in an appropriate zone identified during consultation.",
    material_details: "Pure etched copper plate with protective finish.",
    image_url: null,
    gallery_urls: [],
    optional_price: null,
    show_price: false,
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
];

export const COURSES: CourseRecord[] = [
  {
    id: "course-vedic-vastu",
    slug: "foundations-of-vedic-vastu",
    title: "Foundations of Vedic & Practical Vastu",
    short_description:
      "Structured introduction to directional principles, five elements, and residential floor plan reading under the guidance of Ajay Gaurh.",
    curriculum_overview:
      "Covers directional orientation, Pancha Mahabhuta principles, entrance analysis, room zoning, and practical case discussion.",
    mode_of_learning: "Online & In-Person Mentorship (On Enquiry)",
    duration: "Details shared on enquiry",
    approved_schedule: null,
    approved_fee: null,
    show_schedule: false,
    show_fee: false,
    image_url: "/images/course-vastu-study.jpg",
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "course-nadi-mentorship",
    slug: "applied-astrology-and-nadi-mentorship",
    title: "Astrology & Nadi Mentorship Program",
    short_description:
      "Focused study covering Parashari Astrology, Bhrigu Nandi Nadi, and Nakshatra Nadi fundamentals for aspiring practitioners.",
    curriculum_overview:
      "Guided conceptual study combining classical frameworks with practical chart reading methodology.",
    mode_of_learning: "Guided Mentorship (On Enquiry)",
    duration: "Details shared on enquiry",
    approved_schedule: null,
    approved_fee: null,
    show_schedule: false,
    show_fee: false,
    image_url: "/images/service-vastu-visit.jpg",
    is_featured: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
];

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  {
    id: "ac-residential",
    slug: "residential-vastu",
    name: "Residential Vastu",
    description: "Practical Vastu concepts for homes and apartments.",
    sort_order: 1,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "ac-remedies",
    slug: "vastu-remedies",
    name: "Vastu Remedies",
    description: "Non-demolition approaches and colour guidance.",
    sort_order: 2,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "ac-consultation",
    slug: "consultation-guide",
    name: "Consultation Guide",
    description: "Understanding how a professional Vastu assessment works.",
    sort_order: 3,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
];

export const ARTICLES: ArticleRecord[] = [
  {
    id: "art-residential-spaces",
    category_id: "ac-residential",
    category_name: "Residential Vastu",
    category_slug: "residential-vastu",
    slug: "understanding-vastu-for-residential-spaces",
    title: "Understanding Vastu for Residential Spaces",
    excerpt:
      "How orientation, natural light, functional zoning, and balanced proportions contribute to a calm and comfortable home.",
    content:
      "Vastu Shastra is a traditional Indian architectural system that studies how a building interacts with cardinal directions, sunlight, airflow, and the natural elements.\n\nWhen planning or evaluating a home, a practical Vastu review begins with accurate directional mapping rather than guesswork. Key areas include the main entrance orientation, natural daylight in living areas, kitchen placement, bedroom zoning, and unobstructed movement pathways.\n\nRather than treating Vastu as a rigid set of rules, Natural Vastu evaluates how each family actually uses their home so that recommendations remain practical, harmonious, and respectful of the existing structure.",
    cover_image_url: "/images/hero-indian-home.jpg",
    author_name: "Ajay Gaurh",
    reading_time_minutes: 4,
    published_at: "2026-01-15T00:00:00.000Z",
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "art-non-demolition-remedies",
    category_id: "ac-remedies",
    category_name: "Vastu Remedies",
    category_slug: "vastu-remedies",
    slug: "non-demolition-vastu-remedies-explained",
    title: "Non-Demolition Vastu Remedies Explained",
    excerpt:
      "Practical ways directional and spatial imbalances can be addressed in completed apartments and commercial spaces without structural changes.",
    content:
      "Many homeowners and business operators move into finished buildings where structural alterations are neither permitted nor practical. Modern Vastu consultancy recognizes this reality and focuses on non-demolition remedies.\n\nDepending on the property layout and directional findings, non-structural solutions may involve thoughtful room re-purposing, direction-aligned colour choices, lighting adjustments, elemental balancing, and carefully selected traditional Vastu products such as directional strips or pyramids.\n\nEvery space has unique constraints, which is why remedies are always customized after reviewing the specific floor plan.",
    cover_image_url: "/images/service-dosh-nivaran.jpg",
    author_name: "Ajay Gaurh",
    reading_time_minutes: 4,
    published_at: "2026-01-10T00:00:00.000Z",
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "art-consultation-expectations",
    category_id: "ac-consultation",
    category_name: "Consultation Guide",
    category_slug: "consultation-guide",
    slug: "what-to-expect-during-a-vastu-consultation",
    title: "What to Expect During a Vastu Consultation",
    excerpt:
      "A step-by-step overview of how Natural Vastu assesses residential, commercial, and industrial properties from initial enquiry to implementation.",
    content:
      "A professional Vastu consultation begins by understanding the property type, current layout, and specific concerns of the homeowner or business team.\n\nDuring the assessment, accurate directional degrees are verified, floor plans are mapped across traditional directional grids, and functional usage of each zone is reviewed. For commercial and industrial sites, workflow, entry points, and operational zoning are studied alongside traditional Vastu principles.\n\nFollowing the analysis, clients receive clear, prioritized recommendations, focusing on practical steps that fit naturally into the property.",
    cover_image_url: "/images/service-vastu-visit.jpg",
    author_name: "Ajay Gaurh",
    reading_time_minutes: 5,
    published_at: "2026-01-05T00:00:00.000Z",
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
];

// Genuine client-approved entries only; remain empty until explicitly approved.
export const CASE_STUDIES: CaseStudyRecord[] = [];
export const TESTIMONIALS: TestimonialRecord[] = [];

export const FAQS: FaqRecord[] = [
  {
    id: "faq-1",
    question: "What is a Vastu consultation?",
    answer:
      "A Vastu consultation is a structured evaluation of your residential, commercial, industrial, or plot layout based on directional alignment, natural elements, and functional zoning. Natural Vastu provides practical, property-specific recommendations suited to your space.",
    category: "General",
    sort_order: 1,
    is_featured_home: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "faq-2",
    question: "Do you offer residential and commercial consultations?",
    answer:
      "Yes. Natural Vastu offers dedicated Vastu consultations for apartments, independent homes, offices, retail showrooms, clinics, factories, industrial units, and open plots.",
    category: "Services",
    sort_order: 2,
    is_featured_home: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "faq-3",
    question: "Is demolition necessary for every Vastu remedy?",
    answer:
      "No. In most completed homes and commercial premises, structural demolition is not required. Natural Vastu emphasizes practical, non-demolition remedies including layout adjustments, colour guidance, energy balancing, and appropriate Vastu correction products.",
    category: "Remedies",
    sort_order: 3,
    is_featured_home: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "faq-4",
    question: "How can I book a consultation?",
    answer:
      "You can submit a consultation enquiry through our Book Consultation page or contact us directly by phone (+91 7388733717 / +91 6394727197) or email (naturalvastu@gmail.com). Our team will review your property details and coordinate scheduling.",
    category: "Booking",
    sort_order: 4,
    is_featured_home: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "faq-5",
    question: "Do you provide industrial Vastu guidance?",
    answer:
      "Yes. We provide specialized Factory and Industrial Vastu consultations covering site orientation, entry and dispatch gates, production zones, utilities, storage, and administrative blocks.",
    category: "Industrial",
    sort_order: 5,
    is_featured_home: true,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "faq-6",
    question: "How can I enquire about Vastu products?",
    answer:
      "You can browse our Vastu products and submit a product enquiry directly from any product page, or speak with our consultancy team for guidance on selecting products suited to your property.",
    category: "Products",
    sort_order: 6,
    is_featured_home: false,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "faq-7",
    question: "Are on-site and online consultations both available?",
    answer:
      "Yes. Depending on your location and property needs, Natural Vastu supports both on-site visits and floor-plan-based remote consultations. Preferred mode and availability are coordinated after reviewing your enquiry.",
    category: "Booking",
    sort_order: 7,
    is_featured_home: false,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "faq-8",
    question: "How are consultation charges determined?",
    answer:
      "Consultation scope and charges depend on property type, size, location, and whether an on-site visit or layout assessment is required. Exact details are shared transparently after reviewing your enquiry.",
    category: "General",
    sort_order: 8,
    is_featured_home: false,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "faq-9",
    question: "Do I need a property floor plan before booking?",
    answer:
      "Sharing a floor plan or directional layout sketch helps us prepare thoroughly, though it is optional at the enquiry stage. You can describe it in the booking form and share the plan by WhatsApp or email.",
    category: "Booking",
    sort_order: 9,
    is_featured_home: false,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
  {
    id: "faq-10",
    question: "Is follow-up guidance provided after consultation?",
    answer:
      "Yes. We provide implementation guidance so you can apply recommended spatial, colour, or non-demolition adjustments clearly, and our team remains reachable for follow-up questions.",
    category: "General",
    sort_order: 10,
    is_featured_home: false,
    status: "published",
    created_at: BASE_TIMESTAMP,
    updated_at: BASE_TIMESTAMP,
  },
];

export function getWebsiteSettings(): WebsiteSettings {
  return WEBSITE_SETTINGS;
}

export function listServices(): ServiceRecord[] {
  return SERVICES;
}

export function getServiceBySlug(slug: string): ServiceRecord | null {
  return SERVICES.find((s) => s.slug === slug) ?? null;
}

export function listPropertySegments(): PropertySegment[] {
  return PROPERTY_SEGMENTS;
}

export function getPropertySegmentBySlug(slug: string): PropertySegment | null {
  return PROPERTY_SEGMENTS.find((s) => s.slug === slug) ?? null;
}

export function listProductCategories(): ProductCategory[] {
  return PRODUCT_CATEGORIES;
}

export function listProducts(opts?: {
  categorySlug?: string;
  search?: string;
}): ProductRecord[] {
  let rows = PRODUCTS;
  if (opts?.categorySlug) {
    rows = rows.filter((p) => p.category_slug === opts.categorySlug);
  }
  if (opts?.search) {
    const q = opts.search.trim().toLowerCase();
    if (q) {
      rows = rows.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.short_description.toLowerCase().includes(q) ||
          (p.category_name ?? "").toLowerCase().includes(q)
      );
    }
  }
  return rows;
}

export function getProductBySlug(slug: string): ProductRecord | null {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export function listCourses(): CourseRecord[] {
  return COURSES;
}

export function getCourseBySlug(slug: string): CourseRecord | null {
  return COURSES.find((c) => c.slug === slug) ?? null;
}

export function listArticleCategories(): ArticleCategory[] {
  return ARTICLE_CATEGORIES;
}

export function listArticles(opts?: { limit?: number }): ArticleRecord[] {
  if (opts?.limit) return ARTICLES.slice(0, opts.limit);
  return ARTICLES;
}

export function getArticleBySlug(slug: string): ArticleRecord | null {
  return ARTICLES.find((a) => a.slug === slug) ?? null;
}

export function listCaseStudies(): CaseStudyRecord[] {
  return CASE_STUDIES;
}

export function getCaseStudyBySlug(slug: string): CaseStudyRecord | null {
  return CASE_STUDIES.find((c) => c.slug === slug) ?? null;
}

export function listTestimonials(): TestimonialRecord[] {
  return TESTIMONIALS;
}

export function listFaqs(): FaqRecord[] {
  return FAQS;
}
