-- Natural Vastu Seed Data (Client-Provided Information & Service Structure)
-- Migration 0002: Website Settings, Services, Subcategories, Property Segments, Categories, Products, Courses, FAQs, SEO

INSERT INTO public.website_settings (site_key)
VALUES ('default')
ON CONFLICT (site_key) DO NOTHING;

-- Core Pages
INSERT INTO public.pages (slug, title, subtitle, hero_image_url, status)
VALUES
  ('home', 'Natural Vastu | Vastu & Astrology Consultancy', 'Transforming Spaces into Harmony.', '/images/hero-indian-home.jpg', 'published'),
  ('about', 'About Natural Vastu', 'Understanding Spaces. Creating Harmony.', '/images/about-interior.jpg', 'published'),
  ('founder', 'Ajay Gaurh — Founder & Principal Consultant', 'Rooted in Tradition. Guided by Knowledge.', NULL, 'published')
ON CONFLICT (slug) DO NOTHING;

-- Services (Section 13 & 25)
INSERT INTO public.services (number_label, slug, title, short_description, overview, intended_audience, consultation_scope, approach_notes, image_url, sort_order, is_featured, status)
VALUES
  (
    '01',
    'vastu-visit',
    'Vastu Visit',
    'On-site assessment and personalized guidance for your space.',
    'Comprehensive on-site evaluation of residential, commercial, industrial, and land properties to study layout proportions, directional alignment, natural light, and spatial flow.',
    'Homeowners, architects, business owners, factory operators, and prospective property buyers seeking an in-person assessment.',
    'Directional compass verification, floor plan review, room and functional zone evaluation, entrance analysis, and practical layout recommendations.',
    'Every visit is tailored to the existing architectural structure and the practical needs of the occupants or business operations.',
    '/images/service-vastu-visit.jpg',
    1,
    TRUE,
    'published'
  ),
  (
    '02',
    'vastu-dosh-nivaran',
    'Vastu Dosh Nivaran',
    'Practical and non-demolition remedy options.',
    'Thoughtful Vastu correction solutions designed to address directional and spatial imbalances without structural demolition wherever practical.',
    'Occupants of completed homes, apartments, offices, and commercial establishments looking for non-structural remedies.',
    'Identification of directional imbalances, functional zoning adjustments, element balancing, and practical non-demolition remedial steps.',
    'Recommendations prioritize practical implementation alongside existing interiors and daily routines.',
    '/images/service-dosh-nivaran.jpg',
    2,
    TRUE,
    'published'
  ),
  (
    '03',
    'energy-vastu',
    'Energy Vastu',
    'Traditional space energy assessment and balancing practices.',
    'Traditional space energy evaluation and balancing practices focused on promoting calm, clarity, and comfortable living or working environments.',
    'Residential households, offices, clinics, and commercial spaces seeking traditional energy alignment.',
    'Space energy assessment, directional flow review, and traditional energy-balancing practices tailored to the property.',
    'Conducted in alignment with traditional Vastu principles and practical environmental considerations.',
    '/images/service-energy-vastu.jpg',
    3,
    TRUE,
    'published'
  ),
  (
    '04',
    'colour-vastu',
    'Colour Vastu',
    'Direction-based and room-wise colour guidance.',
    'Structured colour selection guidance aligned with room functions and directional attributes for residential and commercial interiors.',
    'Families renovating or painting homes, interior designers, and commercial workspace planners.',
    'Direction-wise colour palettes, room-by-room wall and accent recommendations, and harmonious material tone guidance.',
    'Balances traditional directional associations with contemporary architectural aesthetics.',
    '/images/service-colour-vastu.jpg',
    4,
    TRUE,
    'published'
  ),
  (
    '05',
    'advanced-remedies',
    'Advanced Remedies',
    'Customized and specialized Vastu recommendations.',
    'Specialized, non-structural Vastu correction techniques customized for complex architectural layouts and specific property requirements.',
    'Properties with structural constraints, rented premises, or complex commercial and industrial footprints.',
    'Detailed floor-plan diagnostics, customized remedial planning, and step-by-step implementation guidance.',
    'Each solution is prepared individually after reviewing property dimensions, usage patterns, and occupant requirements.',
    '/images/service-advanced-remedies.jpg',
    5,
    TRUE,
    'published'
  )
ON CONFLICT (slug) DO NOTHING;

-- Service Subcategories (Exact Section 25 Client Structure)
INSERT INTO public.service_subcategories (service_id, title, slug, sort_order)
SELECT s.id, sub.title, sub.slug, sub.sort_order
FROM public.services s
JOIN (VALUES
  ('vastu-visit', 'Residential Vastu Consultation', 'residential-vastu-consultation', 1),
  ('vastu-visit', 'Commercial Vastu Consultation', 'commercial-vastu-consultation', 2),
  ('vastu-visit', 'Office and Business Vastu', 'office-and-business-vastu', 3),
  ('vastu-visit', 'Factory and Industrial Vastu', 'factory-and-industrial-vastu', 4),
  ('vastu-visit', 'Plot and Property Vastu', 'plot-and-property-vastu', 5),
  ('vastu-visit', 'On-site Vastu Inspection', 'on-site-vastu-inspection', 6),
  ('vastu-dosh-nivaran', 'Residential Vastu Dosh Solutions', 'residential-vastu-dosh-solutions', 1),
  ('vastu-dosh-nivaran', 'Commercial Vastu Remedies', 'commercial-vastu-remedies', 2),
  ('vastu-dosh-nivaran', 'Direction-related Vastu Remedies', 'direction-related-vastu-remedies', 3),
  ('vastu-dosh-nivaran', 'Energy Imbalance Solutions', 'energy-imbalance-solutions', 4),
  ('vastu-dosh-nivaran', 'Practical Vastu Corrections', 'practical-vastu-corrections', 5),
  ('vastu-dosh-nivaran', 'Non-demolition Vastu Remedies', 'non-demolition-vastu-remedies', 6),
  ('energy-vastu', 'Space Energy Analysis', 'space-energy-analysis', 1),
  ('energy-vastu', 'Energy Balancing', 'energy-balancing', 2),
  ('energy-vastu', 'Positive Energy Enhancement', 'positive-energy-enhancement', 3),
  ('energy-vastu', 'Energy Corrections', 'energy-corrections', 4),
  ('energy-vastu', 'Residential and Commercial Energy Solutions', 'residential-and-commercial-energy-solutions', 5),
  ('colour-vastu', 'Colour Selection According to Directions', 'colour-selection-according-to-directions', 1),
  ('colour-vastu', 'Residential Colour Vastu', 'residential-colour-vastu', 2),
  ('colour-vastu', 'Commercial Colour Vastu', 'commercial-colour-vastu', 3),
  ('colour-vastu', 'Room-wise Colour Recommendations', 'room-wise-colour-recommendations', 4),
  ('colour-vastu', 'Direction-based Colour Solutions', 'direction-based-colour-solutions', 5),
  ('advanced-remedies', 'Advanced Vastu Correction Techniques', 'advanced-vastu-correction-techniques', 1),
  ('advanced-remedies', 'Customized Vastu Remedies', 'customized-vastu-remedies', 2),
  ('advanced-remedies', 'Non-structural Vastu Solutions', 'non-structural-vastu-solutions', 3),
  ('advanced-remedies', 'Specialized Energy Remedies', 'specialized-energy-remedies', 4),
  ('advanced-remedies', 'Personalized Vastu Consultation', 'personalized-vastu-consultation', 5)
) AS sub(service_slug, title, slug, sort_order) ON s.slug = sub.service_slug
ON CONFLICT (service_id, slug) DO NOTHING;

-- Property Segments (Section 14 & 24)
INSERT INTO public.property_segments (slug, title, short_title, summary, requirements_overview, consultation_scope, image_url, sort_order, status)
VALUES
  (
    'residential',
    'Residential Vastu',
    'Residential Vastu',
    'Vastu guidance for apartments, independent homes, villas, and residential renovations.',
    'Residential consultations examine main entrances, living areas, kitchens, bedrooms, study zones, water storage, and natural daylight flow.',
    'Floor plan analysis, directional alignment, room-wise functional recommendations, colour guidance, and non-demolition remedies.',
    '/images/space-residential.jpg',
    1,
    'published'
  ),
  (
    'commercial',
    'Commercial Vastu',
    'Commercial Vastu',
    'Thoughtful spatial alignment for offices, retail showrooms, clinics, and business premises.',
    'Commercial assessments address reception placement, leadership cabins, workstations, accounts areas, client seating, and entrance orientation.',
    'Workspace layout evaluation, direction-based desk and cabin planning, colour selection, and practical non-structural remedies.',
    '/images/space-commercial.jpg',
    2,
    'published'
  ),
  (
    'industrial',
    'Industrial Vastu',
    'Industrial Vastu',
    'Practical Vastu planning for factories, warehouses, manufacturing units, and industrial plants.',
    'Industrial consultations evaluate site entry and dispatch gates, heavy machinery zones, raw material storage, finished goods bays, and administrative blocks.',
    'Site orientation study, zone allocation for production and utilities, workflow alignment, and customized industrial remedies.',
    '/images/space-industrial.jpg',
    3,
    'published'
  ),
  (
    'plot-property',
    'Plot & Property Vastu',
    'Plot & Property Vastu',
    'Pre-purchase site evaluation and directional assessment for open plots and upcoming developments.',
    'Plot evaluations consider road alignment, site shape, slope, surrounding surroundings, and suitability for residential or commercial construction.',
    'On-site inspection, compass orientation measurement, pre-construction layout guidance, and site suitability briefing.',
    '/images/space-plot.jpg',
    4,
    'published'
  )
ON CONFLICT (slug) DO NOTHING;

-- Product Categories (Section 17 & 25)
INSERT INTO public.product_categories (slug, name, description, sort_order)
VALUES
  ('vastu-yantra', 'Vastu Yantra', 'Traditional geometric yantras prepared for directional and spatial balancing.', 1),
  ('pyramids', 'Pyramids', 'Precision-crafted Vastu pyramids used in non-demolition remedial applications.', 2),
  ('vastu-strips', 'Vastu Strips', 'Metal and directional Vastu strips for targeted non-structural corrections.', 3),
  ('vastu-correction-products', 'Vastu Correction Products', 'Curated traditional correction tools for residential and commercial spaces.', 4),
  ('energy-balancing-products', 'Energy Balancing Products', 'Traditional products selected to support calm and balanced space energy.', 5),
  ('specialized-remedies', 'Specialized Remedies', 'Property-specific remedy items recommended following individual assessment.', 6)
ON CONFLICT (slug) DO NOTHING;

-- Sample Approved Enquiry-First Products (No fabricated prices)
INSERT INTO public.products (category_id, slug, name, short_description, full_description, usage_guidance, material_details, image_url, show_price, is_featured, status)
SELECT c.id, p.slug, p.name, p.short_description, p.full_description, p.usage_guidance, p.material_details, p.image_url, FALSE, TRUE, 'published'
FROM public.product_categories c
JOIN (VALUES
  (
    'pyramids',
    'brass-crystal-vastu-pyramid',
    'Brass & Crystal Vastu Pyramid',
    'Precision-crafted brass and natural crystal pyramid for directional and spatial balance.',
    'Used as a traditional non-demolition Vastu remedy element after reviewing directional zones and property layout requirements.',
    'Placement depends on the specific directional evaluation of your residential or commercial floor plan.',
    'Crafted brass frame with natural clear crystal core.',
    '/images/service-products.jpg'
  ),
  (
    'vastu-strips',
    'directional-vastu-metal-strips',
    'Directional Vastu Correction Strips',
    'Non-structural metal correction strips used for entrance and zone balancing.',
    'Traditional Vastu strips selected for targeted directional balancing without structural modification to floors or walls.',
    'Recommended for use under qualified consultant guidance based on compass orientation.',
    'Brass, copper, and stainless alloy variants.',
    '/images/service-advanced-remedies.jpg'
  ),
  (
    'vastu-yantra',
    'copper-vastu-yantra-plate',
    'Traditional Copper Vastu Yantra',
    'Etched copper geometric yantra for residential and workplace directional alignment.',
    'A traditional Vastu yantra prepared for residential homes, offices, and commercial establishments seeking structured directional remedies.',
    'Installed in an appropriate zone identified during consultation.',
    'Pure etched copper plate with protective finish.',
    '/images/service-dosh-nivaran.jpg'
  )
) AS p(category_slug, slug, name, short_description, full_description, usage_guidance, material_details, image_url)
ON c.slug = p.category_slug
ON CONFLICT (slug) DO NOTHING;

-- Courses (Section 18 — no fabricated fees/schedules)
INSERT INTO public.courses (slug, title, short_description, curriculum_overview, mode_of_learning, duration, show_schedule, show_fee, image_url, is_featured, status)
VALUES
  (
    'foundations-of-vedic-vastu',
    'Foundations of Vedic & Practical Vastu',
    'Structured introduction to directional principles, five elements, and residential floor plan reading under the guidance of Ajay Gaurh.',
    'Covers directional orientation, Pancha Mahabhuta principles, entrance analysis, room zoning, and practical case discussion.',
    'Online & In-Person Mentorship (On Enquiry)',
    'Details shared on enquiry',
    FALSE,
    FALSE,
    '/images/course-vastu-study.jpg',
    TRUE,
    'published'
  ),
  (
    'applied-astrology-and-nadi-mentorship',
    'Astrology & Nadi Mentorship Program',
    'Focused study covering Parashari Astrology, Bhrigu Nandi Nadi, and Nakshatra Nadi fundamentals for aspiring practitioners.',
    'Guided conceptual study combining classical frameworks with practical chart reading methodology.',
    'Guided Mentorship (On Enquiry)',
    'Details shared on enquiry',
    FALSE,
    FALSE,
    '/images/service-vastu-visit.jpg',
    TRUE,
    'published'
  )
ON CONFLICT (slug) DO NOTHING;

-- Article Categories & Initial Educational Insights (Section 20)
INSERT INTO public.article_categories (slug, name, description, sort_order)
VALUES
  ('residential-vastu', 'Residential Vastu', 'Practical Vastu concepts for homes and apartments.', 1),
  ('vastu-remedies', 'Vastu Remedies', 'Non-demolition approaches and colour guidance.', 2),
  ('consultation-guide', 'Consultation Guide', 'Understanding how a professional Vastu assessment works.', 3)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.articles (category_id, slug, title, excerpt, content, cover_image_url, author_name, reading_time_minutes, published_at, status)
SELECT c.id, a.slug, a.title, a.excerpt, a.content, a.cover_image_url, 'Ajay Gaurh', a.reading_time, NOW() - (a.days_ago || ' days')::INTERVAL, 'published'
FROM public.article_categories c
JOIN (VALUES
  (
    'residential-vastu',
    'understanding-vastu-for-residential-spaces',
    'Understanding Vastu for Residential Spaces',
    'How orientation, natural light, functional zoning, and balanced proportions contribute to a calm and comfortable home.',
    E'Vastu Shastra is a traditional Indian architectural system that studies how a building interacts with cardinal directions, sunlight, airflow, and the natural elements.\n\nWhen planning or evaluating a home, a practical Vastu review begins with accurate directional mapping rather than guesswork. Key areas include the main entrance orientation, natural daylight in living areas, kitchen placement, bedroom zoning, and unobstructed movement pathways.\n\nRather than treating Vastu as a rigid set of rules, Natural Vastu evaluates how each family actually uses their home so that recommendations remain practical, harmonious, and respectful of the existing structure.',
    '/images/insight-residential.jpg',
    4,
    2
  ),
  (
    'vastu-remedies',
    'non-demolition-vastu-remedies-explained',
    'Non-Demolition Vastu Remedies Explained',
    'Practical ways directional and spatial imbalances can be addressed in completed apartments and commercial spaces without structural changes.',
    E'Many homeowners and business operators move into finished buildings where structural alterations are neither permitted nor practical. Modern Vastu consultancy recognizes this reality and focuses on non-demolition remedies.\n\nDepending on the property layout and directional findings, non-structural solutions may involve thoughtful room re-purposing, direction-aligned colour choices, lighting adjustments, elemental balancing, and carefully selected traditional Vastu products such as directional strips or pyramids.\n\nEvery space has unique constraints, which is why remedies are always customized after reviewing the specific floor plan.',
    '/images/service-dosh-nivaran.jpg',
    4,
    7
  ),
  (
    'consultation-guide',
    'what-to-expect-during-a-vastu-consultation',
    'What to Expect During a Vastu Consultation',
    'A step-by-step overview of how Natural Vastu assesses residential, commercial, and industrial properties from initial enquiry to implementation.',
    E'A professional Vastu consultation begins by understanding the property type, current layout, and specific concerns of the homeowner or business team.\n\nDuring the assessment, accurate directional degrees are verified, floor plans are mapped across traditional directional grids, and functional usage of each zone is reviewed. For commercial and industrial sites, workflow, entry points, and operational zoning are studied alongside traditional Vastu principles.\n\nFollowing the analysis, clients receive clear, prioritized recommendations—focusing on practical steps that fit naturally into the property.',
    '/images/insight-commercial.jpg',
    5,
    14
  )
) AS a(category_slug, slug, title, excerpt, content, cover_image_url, reading_time, days_ago)
ON c.slug = a.category_slug
ON CONFLICT (slug) DO NOTHING;

-- Additional review-ready article drafts (hidden from public until client-approved)
INSERT INTO public.articles (category_id, slug, title, excerpt, content, cover_image_url, author_name, reading_time_minutes, published_at, status)
SELECT c.id, a.slug, a.title, a.excerpt, a.content, a.cover_image_url, 'Ajay Gaurh', a.reading_time, NULL, 'draft'
FROM public.article_categories c
JOIN (VALUES
  (
    'vastu-remedies',
    'direction-based-colour-guidance',
    'Direction-Based Colour Guidance for Homes and Offices',
    'An overview of how traditional Colour Vastu aligns wall tones and room finishes with cardinal directions.',
    E'Colour choices influence how bright, calm, or warm a room feels throughout the day. In Colour Vastu, room orientation and functional purpose are reviewed together before selecting paint tones and interior materials.\n\nDraft note for client review: Confirm specific room-wise palette examples before publishing.',
    '/images/service-colour-vastu.jpg',
    4
  ),
  (
    'consultation-guide',
    'traditional-vastu-considerations-for-commercial-properties',
    'Traditional Vastu Considerations for Commercial Properties',
    'How reception, leadership rooms, accounts areas, and operational flow are reviewed during commercial consultancy.',
    E'Commercial properties such as offices, clinics, and showrooms balance customer entry flow with focused workspaces. A Vastu review examines main entrance orientation, seating directions, accounts placement, and daylight distribution.\n\nDraft note for client review: Review and approve before publishing.',
    '/images/space-commercial.jpg',
    5
  ),
  (
    'residential-vastu',
    'property-planning-and-vastu-considerations',
    'Property Planning and Vastu Considerations Before Construction',
    'Key directional and site orientation checks to review when evaluating an open plot or early architectural floor plan.',
    E'Reviewing directional alignment at the plot or pre-construction floor plan stage allows architects and property owners to plan entrances, open setbacks, and utilities thoughtfully before building begins.\n\nDraft note for client review: Confirm before publishing.',
    '/images/space-plot.jpg',
    4
  )
) AS a(category_slug, slug, title, excerpt, content, cover_image_url, reading_time)
ON c.slug = a.category_slug
ON CONFLICT (slug) DO NOTHING;

-- FAQs (Section 21)
INSERT INTO public.faqs (question, answer, category, sort_order, is_featured_home, status)
VALUES
  (
    'What is a Vastu consultation?',
    'A Vastu consultation is a structured evaluation of your residential, commercial, industrial, or plot layout based on directional alignment, natural elements, and functional zoning. Natural Vastu provides practical, property-specific recommendations suited to your space.',
    'General',
    1,
    TRUE,
    'published'
  ),
  (
    'Do you offer residential and commercial consultations?',
    'Yes. Natural Vastu offers dedicated Vastu consultations for apartments, independent homes, offices, retail showrooms, clinics, factories, industrial units, and open plots.',
    'Services',
    2,
    TRUE,
    'published'
  ),
  (
    'Is demolition necessary for every Vastu remedy?',
    'No. In most completed homes and commercial premises, structural demolition is not required. Natural Vastu emphasizes practical, non-demolition remedies including layout adjustments, colour guidance, energy balancing, and appropriate Vastu correction products.',
    'Remedies',
    3,
    TRUE,
    'published'
  ),
  (
    'How can I book a consultation?',
    'You can submit a consultation enquiry through our Book Consultation page or contact us directly by phone (+91 7388733717 / +91 6394727197) or email (naturalvastu@gmail.com). Our team will review your property details and coordinate scheduling.',
    'Booking',
    4,
    TRUE,
    'published'
  ),
  (
    'Do you provide industrial Vastu guidance?',
    'Yes. We provide specialized Factory and Industrial Vastu consultations covering site orientation, entry and dispatch gates, production zones, utilities, storage, and administrative blocks.',
    'Industrial',
    5,
    TRUE,
    'published'
  ),
  (
    'How can I enquire about Vastu products?',
    'You can browse our Vastu Products catalogue and submit a product enquiry directly from any product page, or speak with our consultancy team for guidance on selecting products suited to your property.',
    'Products',
    6,
    TRUE,
    'published'
  ),
  (
    'Are on-site and online consultations both available?',
    'Yes. Depending on your location and property needs, Natural Vastu supports both on-site visits and floor-plan-based remote consultations. Preferred mode and availability are coordinated after reviewing your enquiry.',
    'Booking',
    7,
    FALSE,
    'published'
  ),
  (
    'How are consultation charges determined?',
    'Consultation scope and charges depend on property type, size, location, and whether an on-site visit or layout assessment is required. Exact details are shared transparently after reviewing your enquiry.',
    'General',
    8,
    FALSE,
    'published'
  ),
  (
    'Do I need a property floor plan before booking?',
    'Sharing a floor plan or directional layout sketch helps us prepare thoroughly, though it is optional at the enquiry stage. You can attach a floor plan or property photos directly in the booking form.',
    'Booking',
    9,
    FALSE,
    'published'
  ),
  (
    'Is follow-up guidance provided after consultation?',
    'Yes. We provide implementation guidance so you can apply recommended spatial, colour, or non-demolition adjustments clearly, and our team remains reachable for follow-up questions.',
    'General',
    10,
    FALSE,
    'published'
  )
ON CONFLICT DO NOTHING;

-- Initial Media Assets Registry
INSERT INTO public.media_assets (file_name, url, mime_type, alt_text, caption, folder, is_client_approved)
VALUES
  ('natural-vastu-logo.png', '/images/natural-vastu-logo.png', 'image/png', 'Natural Vastu official transparent house emblem and logotype', 'Official Client Brand Logo (Transparent PNG)', 'brand', TRUE),
  ('hero-indian-home.jpg', '/images/hero-indian-home.jpg', 'image/jpeg', 'Contemporary Indian residence with warm stone, timber details, and landscaped courtyard', 'Homepage Hero Architectural Image', 'homepage', TRUE),
  ('about-interior.jpg', '/images/about-interior.jpg', 'image/jpeg', 'Sunlit contemporary living room with natural timber and indoor greenery', 'About Natural Vastu Interior', 'homepage', TRUE),
  ('about-detail.jpg', '/images/about-detail.jpg', 'image/jpeg', 'Warm oak architectural millwork and natural plaster hallway detail', 'About & Why Natural Vastu Detail', 'homepage', TRUE),
  ('service-vastu-visit.jpg', '/images/service-vastu-visit.jpg', 'image/jpeg', 'Architectural floor plan and brass directional compass', 'Vastu Visit Service', 'services', TRUE),
  ('service-dosh-nivaran.jpg', '/images/service-dosh-nivaran.jpg', 'image/jpeg', 'Balanced natural stone, timber, and brass architectural details', 'Vastu Dosh Nivaran Service', 'services', TRUE),
  ('service-products.jpg', '/images/service-products.jpg', 'image/jpeg', 'Brass and natural crystal Vastu pyramid on travertine stone', 'Vastu Products', 'products', TRUE),
  ('service-energy-vastu.jpg', '/images/service-energy-vastu.jpg', 'image/jpeg', 'Sunlit courtyard interior with lush natural greenery', 'Energy Vastu Service', 'services', TRUE),
  ('service-colour-vastu.jpg', '/images/service-colour-vastu.jpg', 'image/jpeg', 'Direction-aligned interior design colour swatches', 'Colour Vastu Service', 'services', TRUE),
  ('service-advanced-remedies.jpg', '/images/service-advanced-remedies.jpg', 'image/jpeg', 'Brass Vastu correction strips and copper geometric plate', 'Advanced Remedies Service', 'services', TRUE),
  ('space-residential.jpg', '/images/space-residential.jpg', 'image/jpeg', 'Modern residential villa exterior with courtyard', 'Residential Vastu', 'spaces', TRUE),
  ('space-commercial.jpg', '/images/space-commercial.jpg', 'image/jpeg', 'Contemporary corporate office building facade', 'Commercial Vastu', 'spaces', TRUE),
  ('space-industrial.jpg', '/images/space-industrial.jpg', 'image/jpeg', 'Modern industrial warehouse and manufacturing facility', 'Industrial Vastu', 'spaces', TRUE),
  ('space-plot.jpg', '/images/space-plot.jpg', 'image/jpeg', 'Open residential and commercial land plot surrounded by greenery', 'Plot and Property Vastu', 'spaces', TRUE),
  ('course-vastu-study.jpg', '/images/course-vastu-study.jpg', 'image/jpeg', 'Architectural study desk with reference books and compass', 'Learning and Courses', 'courses', TRUE),
  ('insight-residential.jpg', '/images/insight-residential.jpg', 'image/jpeg', 'Sunlit residential living and dining area', 'Residential Vastu Insights', 'insights', TRUE),
  ('insight-commercial.jpg', '/images/insight-commercial.jpg', 'image/jpeg', 'Contemporary architectural office interior', 'Commercial Vastu Insights', 'insights', TRUE)
ON CONFLICT DO NOTHING;

-- SEO Metadata Defaults
INSERT INTO public.seo_metadata (route_path, title, meta_description, schema_type)
VALUES
  ('/', 'Natural Vastu | Vastu Consultant in Kanpur & Uttar Pradesh', 'Personalized Vastu guidance for residential, commercial, and industrial spaces by Ajay Gaurh (MCA) in Kanpur, Uttar Pradesh. Non-demolition remedies since 2005.', 'ProfessionalService'),
  ('/about', 'About Natural Vastu | Practical Vastu Consultancy in Kanpur', 'Learn about Natural Vastu, our architectural approach to Vastu Shastra, vision, mission, and non-demolition consultancy led by Ajay Gaurh.', 'Organization'),
  ('/about/ajay-gaurh', 'Ajay Gaurh | Astrologer & Vastu Consultant in Kanpur', 'Profile of Ajay Gaurh (MCA, Computer Engineer), Astrologer and Vastu Consultant with 18+ years of experience since 2005.', 'Person'),
  ('/services', 'Vastu Services | Visit, Dosh Nivaran, Energy & Colour Vastu', 'Explore Natural Vastu services: On-site Vastu Visit, Vastu Dosh Nivaran, Energy Vastu, Colour Vastu, and Advanced Remedies.', 'Service'),
  ('/products', 'Vastu Products | Yantra, Pyramids & Correction Strips', 'Enquire about curated Vastu products including Vastu Yantra, Pyramids, Vastu Strips, and Energy Balancing remedies from Natural Vastu.', 'CollectionPage'),
  ('/courses', 'Vastu & Astrology Learning | Courses by Ajay Gaurh', 'Explore Vastu and Vedic Astrology learning and mentorship programs guided by Ajay Gaurh at Natural Vastu.', 'Course'),
  ('/insights', 'Vastu Insights & Articles | Natural Vastu', 'Read educational articles on residential Vastu, non-demolition remedies, directional colours, and consultation preparation.', 'Blog'),
  ('/book-consultation', 'Book a Vastu Consultation | Natural Vastu Kanpur', 'Submit a consultation enquiry for residential, commercial, industrial, or plot Vastu assessment in Kanpur and across India.', 'ContactPage'),
  ('/contact', 'Contact Natural Vastu | Ashok Nagar, Kanpur', 'Contact Natural Vastu at 110/14, 80 Feet Road, Ashok Nagar, Kanpur, UP 208012 or call +91 7388733717 / +91 6394727197.', 'ContactPage')
ON CONFLICT (route_path) DO NOTHING;
