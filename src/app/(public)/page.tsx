import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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

  const serviceCards = [
    {
      title: services[0]?.title || "Vastu Visit",
      description: "Personalized assessment and guidance for your property.",
      imageUrl: services[0]?.image_url || "/images/service-vastu-visit.jpg",
      href: `/services/${services[0]?.slug || "vastu-visit"}`,
    },
    {
      title: services[1]?.title || "Vastu Dosh Nivaran",
      description: "Practical remedies for traditional Vastu-related concerns.",
      imageUrl: services[1]?.image_url || "/images/service-dosh-nivaran.jpg",
      href: `/services/${services[1]?.slug || "vastu-dosh-nivaran"}`,
    },
    {
      title: "Vastu Products",
      description: "Traditional products and specialized remedy options.",
      imageUrl: "/images/service-products.jpg",
      href: "/products",
    },
    {
      title: services[2]?.title || "Energy Vastu",
      description: "Traditional approaches to spatial energy concepts.",
      imageUrl: services[2]?.image_url || "/images/service-energy-vastu.jpg",
      href: `/services/${services[2]?.slug || "energy-vastu"}`,
    },
    {
      title: services[3]?.title || "Colour Vastu",
      description: "Direction-based and room-wise colour guidance.",
      imageUrl: services[3]?.image_url || "/images/service-colour-vastu.jpg",
      href: `/services/${services[3]?.slug || "colour-vastu"}`,
    },
    {
      title: services[4]?.title || "Advanced Remedies",
      description: "Customized, non-structural remedy options where appropriate.",
      imageUrl: services[4]?.image_url || "/images/service-advanced-remedies.jpg",
      href: `/services/${services[4]?.slug || "advanced-remedies"}`,
    },
  ];

  const spaceShortCopy: Record<string, string> = {
    residential: "Apartments, homes and villas.",
    commercial: "Offices, clinics and retail spaces.",
    industrial: "Factories, warehouses and industrial units.",
    "plot-property": "Site orientation and pre-construction planning.",
  };

  const journeySteps = [
    { num: "01", title: "Share your requirements" },
    { num: "02", title: "Property assessment" },
    { num: "03", title: "Personalized recommendations" },
    { num: "04", title: "Implementation guidance" },
  ];

  const fallbackCategories = [
    { name: "Yantras", summary: "Traditional geometric Vastu plates." },
    { name: "Pyramids", summary: "Aligned energy correction forms." },
    { name: "Vastu strips", summary: "Directional balancing strips." },
    { name: "Correction products", summary: "Non-structural remedy placement." },
    { name: "Specialized remedies", summary: "Guided custom remedy solutions." },
  ];

  const hasApprovedCaseStudies = settings.show_case_studies && caseStudies.length > 0;
  const hasApprovedTestimonials = settings.show_testimonials && testimonials.length > 0;
  const displayedFaqs = faqs.slice(0, 5);
  const displayedProducts = products.slice(0, 3);

  return (
    <>
      {/* 1. Signature Split Editorial Hero */}
      <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-10 lg:py-16">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-8 border border-[#D9DEDA] bg-white lg:min-h-[560px] lg:grid-cols-12 lg:gap-0">
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:border-r lg:border-[#D9DEDA] lg:p-12 xl:p-14">
              <p className="nv-eyebrow">Vastu &amp; Astrology Consultancy</p>

              <h1 className="nv-hero-heading mt-4 text-[#1D211F]">
                Spaces designed for harmony.
              </h1>

              <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-[#626A65] sm:text-[16.5px]">
                Personalized Vastu guidance for homes, businesses and industrial spaces.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/book-consultation" className="nv-btn-primary">
                  Book a consultation
                </Link>
                <Link href="/services" className="nv-btn-secondary">
                  Explore our expertise
                </Link>
              </div>

              <p className="mt-8 border-t border-[#D9DEDA] pt-4 text-[13px] text-[#626A65]">
                Journey into Vastu and Astrology since {settings.journey_start_year}.
              </p>
            </div>

            <div className="lg:col-span-7 lg:h-full">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDEEE9] lg:aspect-auto lg:h-full lg:min-h-[560px]">
                <Image
                  src={settings.hero_image_url || "/images/hero-indian-home.jpg"}
                  alt="Contemporary Indian residence with warm sandstone, timber, and natural courtyard greenery"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Compact Credibility Strip */}
      <section className="border-b border-[#D9DEDA] bg-white">
        <div className="nv-container">
          <div className="grid grid-cols-2 md:grid-cols-4">
            <div className="border-r border-b border-[#D9DEDA] py-5 pr-4 md:border-b-0 md:pr-6">
              <p className="text-[15px] font-semibold text-[#1D211F]">
                {settings.experience_years_label} years
              </p>
              <p className="mt-0.5 text-[13.5px] text-[#626A65]">
                Study, research and experience
              </p>
            </div>
            <div className="border-b border-[#D9DEDA] py-5 pl-4 md:border-r md:border-b-0 md:px-6">
              <p className="text-[15px] font-semibold text-[#1D211F]">
                Since {settings.journey_start_year}
              </p>
              <p className="mt-0.5 text-[13.5px] text-[#626A65]">
                Journey into Astrology and Vastu
              </p>
            </div>
            <div className="border-r border-[#D9DEDA] py-5 pr-4 md:px-6">
              <p className="text-[15px] font-semibold text-[#1D211F]">
                Residential to industrial
              </p>
              <p className="mt-0.5 text-[13.5px] text-[#626A65]">
                Property-specific consultancy
              </p>
            </div>
            <div className="py-5 pl-4 md:pl-6">
              <p className="text-[15px] font-semibold text-[#1D211F]">
                Practical remedies
              </p>
              <p className="mt-0.5 text-[13.5px] text-[#626A65]">
                Personalized guidance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Editorial — Image-First */}
      <section className="border-b border-[#D9DEDA] bg-white py-14 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="grid grid-cols-12 gap-4 lg:col-span-7">
              <div className="relative col-span-9 aspect-[4/3] overflow-hidden border border-[#D9DEDA] bg-[#F7F6F2]">
                <Image
                  src="/images/about-interior.jpg"
                  alt="Sunlit Indian architectural interior with warm timber beams and indoor courtyard greenery"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 75vw, 42vw"
                />
              </div>
              <div className="relative col-span-3 aspect-[3/4] self-end overflow-hidden border border-[#D9DEDA] bg-[#F7F6F2]">
                <Image
                  src="/images/about-detail.jpg"
                  alt="Warm natural timber joinery and plaster architectural corridor"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 25vw, 15vw"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className="nv-h2 text-[#1D211F]">
                Understanding spaces differently.
              </h2>

              <p className="nv-prose mt-5">
                Natural Vastu brings traditional Vastu knowledge and practical,
                property-specific guidance to residential, commercial and industrial
                environments.
              </p>

              <div className="mt-7">
                <Link href="/about" className="nv-link">
                  <span>About Natural Vastu</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services — Connected Architectural Index */}
      <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-14 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <h2 className="nv-h2 text-[#1D211F]">Our expertise.</h2>
            <Link href="/services" className="nv-link">
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-[#D9DEDA] bg-white sm:grid-cols-2 lg:grid-cols-3">
            {serviceCards.map((svc) => (
              <Link
                key={svc.title}
                href={svc.href}
                className="group flex flex-col border-r border-b border-[#D9DEDA] p-5 transition-colors duration-200 hover:bg-[#F7F6F2]/60 sm:p-6"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDEEE9]">
                  <Image
                    src={svc.imageUrl}
                    alt={svc.title}
                    fill
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 31vw"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="nv-h3 text-[#1D211F] transition-colors group-hover:text-[#125D60]">
                      {svc.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-snug text-[#626A65]">
                      {svc.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-[#125D60] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Spaces We Serve — Immersive Architectural Showcase */}
      <section className="border-b border-[#D9DEDA] bg-white py-14 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <h2 className="nv-h2 text-[#1D211F]">Every space is different.</h2>
            <Link href="/spaces/residential" className="nv-link">
              <span>Explore by space</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {segments.map((seg) => (
              <Link
                key={seg.id}
                href={`/spaces/${seg.slug}`}
                className="group block border border-[#D9DEDA] bg-[#F7F6F2] transition-colors duration-200 hover:border-[#125D60]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDEEE9]">
                  <Image
                    src={seg.image_url}
                    alt={seg.title}
                    fill
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 48vw"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#D9DEDA] bg-white px-5 py-4 sm:px-6">
                  <div>
                    <h3 className="text-[18px] font-medium text-[#1D211F] transition-colors group-hover:text-[#125D60]">
                      {seg.title.replace(" Vastu", "")}
                    </h3>
                    <p className="mt-0.5 text-[14px] text-[#626A65]">
                      {spaceShortCopy[seg.slug] || seg.summary}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#125D60] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Founder — Compact Editorial Feature */}
      <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-14 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <FounderVisual
                founderName={settings.founder_name}
                qualification={settings.founder_qualification}
                profession={settings.founder_profession}
                journeyStartYear={settings.journey_start_year}
                experienceYearsLabel={settings.experience_years_label}
                photoUrl={settings.founder_photo_url}
                photoApproved={settings.founder_photo_approved}
                compact
              />
            </div>

            <div className="lg:col-span-7">
              <h2 className="nv-h2 text-[#1D211F]">Knowledge built over years.</h2>

              <p className="mt-4 text-[14.5px] font-medium text-[#125D60]">
                {settings.founder_name} · {settings.founder_qualification}
              </p>

              <p className="nv-prose mt-4">
                Since {settings.journey_start_year}, {settings.founder_name} has dedicated
                himself to the study and practice of Astrology and Vastu, alongside
                teaching and mentoring aspiring practitioners.
              </p>

              <div className="mt-7">
                <Link href="/about/ajay-gaurh" className="nv-link">
                  <span>Meet our founder</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Consultation Journey — 4-Step Hairline Sequence */}
      <section className="border-b border-[#D9DEDA] bg-white py-14 lg:py-20">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <h2 className="nv-h2 text-[#1D211F]">Your consultation journey.</h2>
            <Link href="/book-consultation" className="nv-link">
              <span>Book a consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-[#D9DEDA] sm:grid-cols-2 lg:grid-cols-4">
            {journeySteps.map((step) => (
              <div
                key={step.num}
                className="border-r border-b border-[#D9DEDA] p-6 sm:p-7"
              >
                <span className="text-[12.5px] font-medium text-[#125D60]">
                  {step.num}
                </span>
                <h3 className="mt-3 text-[17.5px] font-medium text-[#1D211F]">
                  {step.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Vastu Products — Structured Gallery */}
      {settings.show_products_on_home && (
        <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-14 lg:py-24">
          <div className="nv-container">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
              <h2 className="nv-h2 text-[#1D211F]">Vastu products.</h2>
              <Link href="/products" className="nv-link">
                <span>View catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {displayedProducts.length > 0 ? (
              <div className="grid grid-cols-1 border-t border-l border-[#D9DEDA] bg-white sm:grid-cols-2 lg:grid-cols-3">
                {displayedProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group flex flex-col border-r border-b border-[#D9DEDA] p-5 transition-colors hover:bg-[#F7F6F2]/60 sm:p-6"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDEEE9]">
                      <Image
                        src={product.image_url}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, 31vw"
                      />
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[12px] text-[#626A65]">
                          {product.category_name || "Remedy Product"}
                        </p>
                        <h3 className="mt-1 text-[18px] font-medium text-[#1D211F] transition-colors group-hover:text-[#125D60]">
                          {product.name}
                        </h3>
                      </div>
                      <span className="mt-1 shrink-0 text-[13px] font-medium text-[#125D60]">
                        {product.show_price && product.optional_price
                          ? `₹${product.optional_price}`
                          : "Enquire"}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 border-t border-l border-[#D9DEDA] bg-white sm:grid-cols-2 lg:grid-cols-5">
                {(productCategories.length > 0
                  ? productCategories.slice(0, 5).map((cat) => ({
                      name: cat.name,
                      summary: cat.description,
                    }))
                  : fallbackCategories
                ).map((cat) => (
                  <Link
                    key={cat.name}
                    href="/products"
                    className="border-r border-b border-[#D9DEDA] p-6 transition-colors hover:bg-[#F7F6F2]"
                  >
                    <h3 className="text-[17px] font-medium text-[#1D211F]">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-[#626A65]">
                      {cat.summary}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 9. Learning & Education — Image-Led Feature */}
      {settings.show_courses_on_home && (
        <section className="border-b border-[#D9DEDA] bg-white py-14 lg:py-24">
          <div className="nv-container">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9DEDA] bg-[#F7F6F2]">
                  <Image
                    src={courses[0]?.image_url || "/images/course-vastu-study.jpg"}
                    alt="Vastu and architectural study desk with wooden courtyard model and brass compass"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <h2 className="nv-h2 text-[#1D211F]">Learn with Natural Vastu.</h2>
                <p className="nv-prose mt-4">
                  Explore Astrology and Vastu through {settings.founder_name}&apos;s
                  teaching and mentoring.
                </p>
                <div className="mt-7">
                  <Link href="/courses" className="nv-link">
                    <span>Explore learning</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Optional Case Studies & Testimonials (only if client-approved records exist) */}
      {hasApprovedCaseStudies && (
        <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-14 lg:py-20">
          <div className="nv-container">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="nv-h2 text-[#1D211F]">Documented spaces.</h2>
              <Link href="/case-studies" className="nv-link">
                <span>View case studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {caseStudies.slice(0, 3).map((cs) => (
                <Link
                  key={cs.id}
                  href={`/case-studies/${cs.slug}`}
                  className="group border border-[#D9DEDA] bg-white"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={cs.cover_image_url || "/images/space-residential.jpg"}
                      alt={cs.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 31vw"
                    />
                  </div>
                  <div className="border-t border-[#D9DEDA] p-5">
                    <p className="text-[12px] text-[#125D60]">{cs.property_segment}</p>
                    <h3 className="mt-1 text-[18px] font-medium text-[#1D211F]">
                      {cs.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {hasApprovedTestimonials && (
        <section className="border-b border-[#D9DEDA] bg-white py-14 lg:py-20">
          <div className="nv-container">
            <h2 className="nv-h2 text-[#1D211F]">Client experiences.</h2>
            <div className="mt-8 grid grid-cols-1 border-t border-l border-[#D9DEDA] md:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <blockquote
                  key={t.id}
                  className="border-r border-b border-[#D9DEDA] p-6"
                >
                  <p className="text-[15px] leading-relaxed text-[#1D211F]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-[13.5px] font-medium text-[#626A65]">
                    {t.client_name} · {t.city}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Insights — Compact 3-Article Editorial Grid */}
      {articles.length > 0 && (
        <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-14 lg:py-24">
          <div className="nv-container">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
              <h2 className="nv-h2 text-[#1D211F]">Perspectives &amp; insights.</h2>
              <Link href="/insights" className="nv-link">
                <span>All insights</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 border-t border-l border-[#D9DEDA] bg-white md:grid-cols-3">
              {articles.map((article) => (
                <Link
                  key={article.id}
                  href={`/insights/${article.slug}`}
                  className="group flex flex-col border-r border-b border-[#D9DEDA] p-5 transition-colors hover:bg-[#F7F6F2]/60 sm:p-6"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDEEE9]">
                    <Image
                      src={article.cover_image_url}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 31vw"
                    />
                  </div>
                  <p className="mt-4 text-[12px] font-medium text-[#125D60]">
                    {article.category_name || "Insights"}
                  </p>
                  <h3 className="mt-1.5 text-[18px] font-medium leading-snug text-[#1D211F] transition-colors group-hover:text-[#125D60]">
                    {article.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#626A65] group-hover:text-[#125D60]">
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. FAQ — Compact Accordion (4-5 items) */}
      {displayedFaqs.length > 0 && (
        <section className="bg-white py-14 lg:py-24">
          <div className="nv-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="nv-h2 text-[#1D211F]">Questions.</h2>
                <div className="mt-6">
                  <Link href="/faq" className="nv-link">
                    <span>All questions</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8">
                <FaqAccordion faqs={displayedFaqs} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 12. Final Compact CTA */}
      <ConsultationCtaBanner />
    </>
  );
}
