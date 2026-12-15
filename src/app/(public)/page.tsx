import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { FounderVisual } from "@/components/shared/FounderVisual";
import {
  getWebsiteSettings,
  listArticles,
  listCaseStudies,
  listCourses,
  listFaqs,
  listProductCategories,
  listProducts,
  listPropertySegments,
  listServices,
  listTestimonials,
} from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  return {
    title: settings.default_seo_title,
    description: settings.default_seo_description,
    alternates: { canonical: "/" },
  };
}

export default async function HomePage() {
  const [
    settings,
    services,
    segments,
    productCategories,
    products,
    courses,
    caseStudies,
    testimonials,
    articles,
    faqs,
  ] = await Promise.all([
    getWebsiteSettings(),
    listServices(false),
    listPropertySegments(false),
    listProductCategories(false),
    listProducts({ includeDrafts: false }),
    listCourses(false),
    listCaseStudies(false),
    listTestimonials(false),
    listArticles({ includeDrafts: false, limit: 3 }),
    listFaqs(false),
  ]);

  // Clean 6-service structure (Section 17)
  const sixServices = [
    {
      id: services[0]?.id || "vastu-visit",
      title: services[0]?.title || "Vastu Visit",
      description:
        "On-site Vastu assessment and personalized consultation for residential, commercial, industrial and property planning requirements.",
      imageUrl: services[0]?.image_url || "/images/service-vastu-visit.jpg",
      href: `/services/${services[0]?.slug || "vastu-visit"}`,
    },
    {
      id: services[1]?.id || "vastu-dosh-nivaran",
      title: services[1]?.title || "Vastu Dosh Nivaran",
      description:
        "Practical recommendations and suitable traditional remedy options for direction-related and spatial Vastu concerns.",
      imageUrl: services[1]?.image_url || "/images/service-dosh-nivaran.jpg",
      href: `/services/${services[1]?.slug || "vastu-dosh-nivaran"}`,
    },
    {
      id: "vastu-products",
      title: "Vastu Products",
      description:
        "A selection of traditional Vastu products, including yantras, pyramids, strips and specialized correction products.",
      imageUrl: "/images/service-products.jpg",
      href: "/products",
    },
    {
      id: services[2]?.id || "energy-vastu",
      title: services[2]?.title || "Energy Vastu",
      description:
        "Traditional approaches to understanding spatial energy concepts and property-specific balancing practices.",
      imageUrl: services[2]?.image_url || "/images/service-energy-vastu.jpg",
      href: `/services/${services[2]?.slug || "energy-vastu"}`,
    },
    {
      id: services[3]?.id || "colour-vastu",
      title: services[3]?.title || "Colour Vastu",
      description:
        "Room-wise and direction-based colour recommendations informed by traditional Vastu principles.",
      imageUrl: services[3]?.image_url || "/images/service-colour-vastu.jpg",
      href: `/services/${services[3]?.slug || "colour-vastu"}`,
    },
    {
      id: services[4]?.id || "advanced-remedies",
      title: services[4]?.title || "Advanced Remedies",
      description:
        "Customized and specialized Vastu recommendations, including non-structural remedy options where appropriate.",
      imageUrl: services[4]?.image_url || "/images/service-advanced-remedies.jpg",
      href: `/services/${services[4]?.slug || "advanced-remedies"}`,
    },
  ];

  const founderExpertise = [
    "Parashari Astrology",
    "Bhrigu Nandi Nadi",
    "Nakshatra Nadi",
    "Vedic Vastu",
    "Advanced Vastu",
    "Energy Vastu",
    "Aroma Vastu",
    "Industrial Vastu",
  ];

  const processSteps = [
    {
      num: "01",
      title: "Share your requirements.",
      desc: "Tell us about your property type, layout status, and specific spatial questions.",
    },
    {
      num: "02",
      title: "Property and layout assessment.",
      desc: "Floor plans, directional alignment, and room usage are reviewed carefully.",
    },
    {
      num: "03",
      title: "Review relevant Vastu considerations.",
      desc: "Understand the directional orientation and key zones of your property clearly.",
    },
    {
      num: "04",
      title: "Receive personalized recommendations.",
      desc: "Practical suggestions covering spatial arrangements, colours, and non-demolition remedies.",
    },
    {
      num: "05",
      title: "Discuss implementation guidance.",
      desc: "Clear explanation so you can apply the guidance comfortably at your pace.",
    },
  ];

  const whyPoints = [
    {
      title: "Individual property requirements",
      desc: "Every consultation considers the existing structure, orientation, and daily function of your specific property.",
    },
    {
      title: "Practical consultation approach",
      desc: "Guidance is communicated clearly without fear-based claims or unrealistic promises.",
    },
    {
      title: "Experience across property types",
      desc: "Consultancy spanning apartments, independent homes, offices, retail spaces, industrial units, and open plots.",
    },
    {
      title: "Suitable non-demolition remedy options",
      desc: "Where appropriate, recommendations include non-structural adjustments, colour choices, and traditional Vastu items.",
    },
    {
      title: "Traditional knowledge and teaching experience",
      desc: "Grounded in over 18 years of study, practical consultation, and mentoring aspiring practitioners.",
    },
  ];

  const featuredFaqs = faqs.filter((f) => f.is_featured_home).slice(0, 6);

  return (
    <>
      {/* 14. HERO SECTION — Calm Architectural Proportions */}
      <section className="bg-white py-10 lg:py-16">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Content (~42% = 5 cols) */}
            <div className="lg:col-span-5">
              <p className="nv-eyebrow">{settings.hero_eyebrow}</p>

              <h1 className="nv-hero-heading mt-4 text-[#202422]">
                Transforming spaces into harmony.
              </h1>

              <p className="nv-prose mt-5">{settings.hero_description}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center justify-center rounded-[4px] bg-[#125D60] px-6 py-3 text-[14.5px] font-medium text-white transition-colors duration-200 hover:bg-[#123B3C]"
                >
                  {settings.hero_primary_cta_label}
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-[4px] border border-[#202422] bg-white px-6 py-3 text-[14.5px] font-medium text-[#202422] transition-colors duration-200 hover:bg-[#202422] hover:text-white"
                >
                  {settings.hero_secondary_cta_label}
                </Link>
              </div>
            </div>

            {/* Right Architectural Image (~58% = 7 cols, clean rectangular edges) */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0]">
                <Image
                  src={settings.hero_image_url}
                  alt="Contemporary residential courtyard architecture in warm natural daylight"
                  fill
                  priority
                  loading="eager"
                  decoding="sync"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 15. EXPERIENCE AND TRUST STRIP */}
      <section className="border-y border-[#DDE2DF] bg-white">
        <div className="nv-container">
          <div className="grid grid-cols-1 divide-y divide-[#DDE2DF] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
            <div className="py-5 sm:pr-6">
              <p className="text-[15px] font-medium text-[#202422]">
                18+ years of study, research and practical experience.
              </p>
            </div>
            <div className="py-5 sm:pl-6 lg:px-6">
              <p className="text-[15px] font-medium text-[#202422]">
                Journey into Astrology and Vastu since 2005.
              </p>
            </div>
            <div className="py-5 sm:pr-6 lg:px-6">
              <p className="text-[15px] font-medium text-[#202422]">
                Residential, commercial and industrial consultancy.
              </p>
            </div>
            <div className="py-5 sm:pl-6 lg:pl-6">
              <p className="text-[15px] font-medium text-[#202422]">
                Personalized non-demolition remedy options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 16. ABOUT NATURAL VASTU */}
      <section className="bg-[#F5F4F0] py-16 md:py-20 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#DDE2DF] bg-white">
                <Image
                  src="/images/about-interior.jpg"
                  alt="Thoughtfully designed residential interior with natural timber, stone, and daylight"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="nv-h2 text-[#202422]">
                A thoughtful approach to every space.
              </h2>

              <div className="nv-prose mt-5 space-y-4">
                <p>
                  Natural Vastu provides personalized Vastu consultancy for
                  residential, commercial and industrial properties.
                </p>
                <p>
                  Our approach considers the unique layout, directions, colours and
                  requirements of each property through traditional Vastu principles.
                </p>
                <p>
                  Under the guidance of {settings.founder_name}, we offer practical
                  recommendations, customized remedies and property-specific
                  consultation.
                </p>
              </div>

              <div className="mt-7">
                <Link href="/about" className="nv-link text-[15px]">
                  <span>About Natural Vastu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 17. SERVICES — CLEAN 3-COLUMN x 2-ROW EDITORIAL GRID */}
      <section className="bg-white py-16 md:py-20 lg:py-24">
        <div className="nv-container">
          <div className="flex flex-col justify-between gap-4 border-b border-[#DDE2DF] pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="nv-h2 text-[#202422]">Our services</h2>
              <p className="nv-prose mt-2">
                Comprehensive Vastu consultancy, directional guidance, and traditional
                remedy options.
              </p>
            </div>
            <Link href="/services" className="nv-link shrink-0 text-[14.5px]">
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {sixServices.map((svc) => (
              <article key={svc.id} className="group flex flex-col justify-between">
                <div>
                  <Link href={svc.href} className="block">
                    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0]">
                      <Image
                        src={svc.imageUrl}
                        alt={svc.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 31vw"
                      />
                    </div>
                  </Link>
                  <h3 className="nv-h4 mt-4 text-[#202422]">
                    <Link href={svc.href} className="hover:text-[#125D60]">
                      {svc.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#606762]">
                    {svc.description}
                  </p>
                </div>

                <div className="mt-4">
                  <Link href={svc.href} className="nv-link text-[14px]">
                    <span>Explore {svc.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 18. PROPERTY SEGMENTS — 2x2 BALANCED ARCHITECTURAL GRID */}
      <section className="bg-[#123B3C] py-16 text-white md:py-20 lg:py-24">
        <div className="nv-container">
          <div className="max-w-2xl">
            <h2 className="nv-h2 text-white">Spaces we serve</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#D5E0DF]">
              Property-specific Vastu consultation tailored to how each residential,
              commercial, industrial, or land space is planned and used.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {segments.map((seg) => (
              <Link
                key={seg.id}
                href={`/spaces/${seg.slug}`}
                className="group overflow-hidden rounded-[4px] border border-white/15 bg-[#0E3031]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={seg.image_url}
                    alt={seg.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 48vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-[20px] font-medium text-white">
                      {seg.title}
                    </h3>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-white/80 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#D5E0DF]">
                    {seg.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 19. FOUNDER PROFILE */}
      <section className="bg-white py-16 md:py-20 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <FounderVisual settings={settings} />
            </div>

            <div className="lg:col-span-7">
              <h2 className="nv-h2 text-[#202422]">
                Guidance led by {settings.founder_name}
              </h2>
              <p className="mt-2 text-[15.5px] font-medium text-[#125D60]">
                {settings.founder_qualification} · {settings.founder_profession}
              </p>

              <div className="nv-prose mt-5 space-y-4">
                <p>
                  {settings.founder_name}&apos;s journey into Astrology and Vastu began
                  in {settings.journey_start_year}. With over 18 years of dedicated
                  study, research and practical experience, he advises clients across
                  residential, commercial, and industrial properties.
                </p>
                <p>
                  Alongside active consultancy, he teaches and mentors aspiring
                  practitioners across Vedic Astrology and Vastu disciplines.
                </p>
              </div>

              <div className="mt-7 border-t border-[#DDE2DF] pt-6">
                <h3 className="text-[14px] font-semibold text-[#202422]">
                  Areas of expertise
                </h3>
                <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-[14.5px] text-[#606762] sm:grid-cols-4">
                  {founderExpertise.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <Link href="/about/ajay-gaurh" className="nv-link text-[15px]">
                  <span>View founder profile</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 20. CONSULTATION PROCESS */}
      <section className="border-y border-[#DDE2DF] bg-[#F5F4F0] py-16 md:py-20 lg:py-24">
        <div className="nv-container">
          <div className="flex flex-col justify-between gap-6 border-b border-[#DDE2DF] pb-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <h2 className="nv-h2 text-[#202422]">How a consultation works.</h2>
              <p className="nv-prose mt-2">
                A clear, structured process from initial enquiry to practical
                implementation guidance.
              </p>
            </div>
            <Link
              href="/book-consultation"
              className="inline-flex shrink-0 items-center justify-center rounded-[4px] bg-[#125D60] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#123B3C]"
            >
              Book a consultation
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 divide-y divide-[#DDE2DF] lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {processSteps.map((step) => (
              <div key={step.num} className="py-5 lg:px-5 lg:first:pl-0 lg:last:pr-0">
                <p className="text-[14px] font-semibold text-[#125D60]">
                  {step.num}
                </p>
                <h3 className="mt-2 text-[17px] font-medium leading-snug text-[#202422]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#606762]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 21. WHY NATURAL VASTU */}
      <section className="bg-white py-16 md:py-20 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="nv-h2 text-[#202422]">Why Natural Vastu</h2>
              <p className="nv-prose mt-3">
                Practical consultancy grounded in traditional principles, individual
                attention, and clear communication.
              </p>
              <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0]">
                <Image
                  src="/images/about-detail.jpg"
                  alt="Warm natural timber joinery and architectural wall detail"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

            <div className="divide-y divide-[#DDE2DF] border-y border-[#DDE2DF] lg:col-span-7">
              {whyPoints.map((pt) => (
                <div key={pt.title} className="py-5">
                  <h3 className="text-[18px] font-medium text-[#202422]">
                    {pt.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#606762]">
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 22. PRODUCT CATALOGUE */}
      {settings.show_products_on_home && (
        <section className="border-t border-[#DDE2DF] bg-[#F5F4F0] py-16 md:py-20 lg:py-24">
          <div className="nv-container">
            <div className="flex flex-col justify-between gap-6 border-b border-[#DDE2DF] pb-6 md:flex-row md:items-end">
              <div>
                <h2 className="nv-h2 text-[#202422]">Vastu products</h2>
                <p className="nv-prose mt-2">
                  Traditional Vastu yantras, pyramids, strips, and energy-balancing
                  remedies available on enquiry.
                </p>
              </div>
              <Link href="/products" className="nv-link shrink-0 text-[14.5px]">
                <span>Browse product catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {productCategories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${encodeURIComponent(cat.slug)}`}
                  className="rounded-[4px] border border-[#DDE2DF] bg-white px-3.5 py-1.5 text-[13.5px] font-medium text-[#202422] transition-colors hover:border-[#125D60] hover:text-[#125D60]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            {products.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                {products.slice(0, 3).map((product) => (
                  <article
                    key={product.id}
                    className="flex flex-col justify-between rounded-[4px] border border-[#DDE2DF] bg-white p-5"
                  >
                    <div>
                      <Link href={`/products/${product.slug}`} className="block">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#F5F4F0]">
                          <Image
                            src={product.image_url}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 31vw"
                          />
                        </div>
                      </Link>
                      {product.category_name && (
                        <p className="mt-4 text-[12.5px] font-medium text-[#125D60]">
                          {product.category_name}
                        </p>
                      )}
                      <h3 className="nv-h4 mt-1 text-[#202422]">
                        <Link href={`/products/${product.slug}`} className="hover:text-[#125D60]">
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-[#606762]">
                        {product.short_description}
                      </p>
                      {product.show_price && product.optional_price !== null && (
                        <p className="mt-3 text-[15px] font-medium text-[#202422]">
                          INR {product.optional_price.toLocaleString("en-IN")}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 border-t border-[#DDE2DF] pt-4">
                      <Link href={`/products/${product.slug}`} className="nv-link text-[14px]">
                        <span>
                          {product.show_price && product.optional_price !== null
                            ? "View product"
                            : "Enquire for details"}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 23. LEARNING AND EDUCATION */}
      {settings.show_courses_on_home && (
        <section className="border-t border-[#DDE2DF] bg-white py-16 md:py-20 lg:py-24">
          <div className="nv-container">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <h2 className="nv-h2 text-[#202422]">Learning and mentorship</h2>
                <p className="nv-prose mt-3">
                  Alongside consultancy, {settings.founder_name} teaches and mentors
                  students and aspiring practitioners in traditional Vastu Shastra and
                  Vedic Astrology principles.
                </p>
                <div className="mt-6">
                  <Link href="/courses" className="nv-link text-[15px]">
                    <span>Explore learning programs</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                {courses.length > 0 ? (
                  courses.slice(0, 2).map((course) => (
                    <article
                      key={course.id}
                      className="flex flex-col justify-between rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0]"
                    >
                      <div>
                        <Link href={`/courses/${course.slug}`} className="block">
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[4px] bg-white">
                            <Image
                              src={course.image_url}
                              alt={course.title}
                              fill
                              className="object-cover"
                              sizes="(max-width: 640px) 100vw, 28vw"
                            />
                          </div>
                        </Link>
                        <div className="p-5">
                          {course.mode_of_learning && (
                            <p className="text-[12.5px] font-medium text-[#125D60]">
                              {course.mode_of_learning}
                            </p>
                          )}
                          <h3 className="mt-1.5 text-[19px] font-medium leading-snug text-[#202422]">
                            <Link href={`/courses/${course.slug}`} className="hover:text-[#125D60]">
                              {course.title}
                            </Link>
                          </h3>
                          <p className="mt-2 text-[14.5px] leading-relaxed text-[#606762]">
                            {course.short_description}
                          </p>
                        </div>
                      </div>
                      <div className="border-t border-[#DDE2DF] px-5 py-3.5">
                        <Link href={`/courses/${course.slug}`} className="nv-link text-[14px]">
                          <span>Course details &amp; enquiry</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0] p-6 sm:col-span-2">
                    <h3 className="nv-h4 text-[#202422]">
                      Vastu &amp; Astrology Mentorship Enquiries
                    </h3>
                    <p className="mt-2 text-[15px] text-[#606762]">
                      Submit an enquiry to learn about upcoming study formats and
                      mentorship availability with {settings.founder_name}.
                    </p>
                    <Link
                      href="/courses"
                      className="mt-4 inline-flex items-center justify-center rounded-[4px] bg-[#125D60] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#123B3C]"
                    >
                      Enquire about learning
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 24. CASE STUDIES & TESTIMONIALS (Strictly shown only when client-approved & published) */}
      {settings.show_case_studies && caseStudies.length > 0 && (
        <section className="border-t border-[#DDE2DF] bg-[#F5F4F0] py-16 md:py-20">
          <div className="nv-container">
            <div className="flex flex-col justify-between gap-4 border-b border-[#DDE2DF] pb-6 md:flex-row md:items-end">
              <h2 className="nv-h2 text-[#202422]">Client-approved case studies</h2>
              <Link href="/case-studies" className="nv-link text-[14.5px]">
                <span>View case studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {caseStudies.slice(0, 3).map((cs) => (
                <Link
                  key={cs.id}
                  href={`/case-studies/${cs.slug}`}
                  className="rounded-[4px] border border-[#DDE2DF] bg-white p-6 hover:border-[#125D60]"
                >
                  <p className="text-[12.5px] font-medium text-[#125D60]">
                    {cs.property_segment}
                  </p>
                  <h3 className="nv-h4 mt-1.5 text-[#202422]">{cs.title}</h3>
                  <p className="mt-2 text-[14.5px] text-[#606762]">{cs.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {settings.show_testimonials && testimonials.length > 0 && (
        <section className="border-t border-[#DDE2DF] bg-white py-16 md:py-20">
          <div className="nv-container">
            <h2 className="nv-h2 text-[#202422]">Client feedback</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <blockquote
                  key={t.id}
                  className="flex flex-col justify-between rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0] p-6"
                >
                  <p className="text-[15.5px] leading-relaxed text-[#202422]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-5 border-t border-[#DDE2DF] pt-4 text-[14px]">
                    <p className="font-medium text-[#202422]">{t.client_name}</p>
                    {(t.property_type || t.city) && (
                      <p className="text-[#606762]">
                        {[t.property_type, t.city].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 25. INSIGHTS AND ARTICLES */}
      {articles.length > 0 && (
        <section className="border-t border-[#DDE2DF] bg-[#F5F4F0] py-16 md:py-20 lg:py-24">
          <div className="nv-container">
            <div className="flex flex-col justify-between gap-4 border-b border-[#DDE2DF] pb-6 md:flex-row md:items-end">
              <div>
                <h2 className="nv-h2 text-[#202422]">Insights and articles</h2>
                <p className="nv-prose mt-2">
                  Practical guides on residential Vastu, non-demolition remedies, and
                  preparing for a consultation.
                </p>
              </div>
              <Link href="/insights" className="nv-link shrink-0 text-[14.5px]">
                <span>All articles</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {articles.map((article) => (
                <article key={article.id} className="group flex flex-col">
                  <Link href={`/insights/${article.slug}`} className="block">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#DDE2DF] bg-white">
                      <Image
                        src={article.cover_image_url}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, 31vw"
                      />
                    </div>
                  </Link>
                  <div className="mt-4 flex items-center gap-2 text-[13px] text-[#606762]">
                    {article.category_name && (
                      <span className="font-medium text-[#125D60]">
                        {article.category_name}
                      </span>
                    )}
                    <span>·</span>
                    <span>{article.reading_time_minutes} min read</span>
                  </div>
                  <h3 className="nv-h4 mt-1.5 text-[#202422] group-hover:text-[#125D60]">
                    <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#606762]">
                    {article.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 26. FAQ SECTION */}
      {featuredFaqs.length > 0 && (
        <section className="border-t border-[#DDE2DF] bg-white py-16 md:py-20 lg:py-24">
          <div className="nv-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="nv-h2 text-[#202422]">
                  Frequently asked questions
                </h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#606762]">
                  Answers to common questions about our consultation process,
                  property types, and product enquiries.
                </p>
                <div className="mt-5">
                  <Link href="/faq" className="nv-link text-[14.5px]">
                    <span>View all FAQs</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion faqs={featuredFaqs} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 27. FINAL CONSULTATION CTA */}
      <div className="border-b border-white/15">
        <ConsultationCtaBanner />
      </div>
    </>
  );
}
