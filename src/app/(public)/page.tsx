import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ConsultationProcess } from "@/components/home/ConsultationProcess";
import { DirectionExplorer } from "@/components/home/DirectionExplorer";
import { HeroSlider } from "@/components/home/HeroSlider";
import { HomeConsultationSection } from "@/components/home/HomeConsultationSection";
import {
  ServiceExplorer,
  type ServiceExplorerItem,
} from "@/components/home/ServiceExplorer";
import { SpacesShowcase } from "@/components/home/SpacesShowcase";
import { VisualGallery } from "@/components/home/VisualGallery";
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
} from "@/data/static-site";

export function generateMetadata(): Metadata {
  const settings = getWebsiteSettings();
  return {
    title: settings.default_seo_title,
    description: settings.default_seo_description,
    alternates: { canonical: "/" },
  };
}

export default function HomePage() {
  const settings = getWebsiteSettings();
  const services = listServices();
  const segments = listPropertySegments();
  const productCategories = listProductCategories();
  const products = listProducts();
  const courses = listCourses();
  const caseStudies = listCaseStudies();
  const testimonials = listTestimonials();
  const articles = listArticles({ limit: 3 });
  const faqs = listFaqs();

  const serviceExplorerItems: ServiceExplorerItem[] = [
    {
      num: "01",
      title: services[0]?.title || "Vastu Visit",
      shortDesc:
        services[0]?.short_description ||
        "On-site evaluation of layout proportions, directional alignment, natural light, and spatial flow.",
      imageUrl: services[0]?.image_url || "/images/service-vastu-visit.jpg",
      imageAlt: "Architectural floor plan and brushed brass directional compass",
      href: `/services/${services[0]?.slug || "vastu-visit"}`,
    },
    {
      num: "02",
      title: services[1]?.title || "Vastu Dosh Nivaran",
      shortDesc:
        services[1]?.short_description ||
        "Practical correction options tailored for spatial imbalances without structural demolition.",
      imageUrl: services[1]?.image_url || "/images/service-dosh-nivaran.jpg",
      imageAlt: "Natural timber and limestone joinery meeting an inset brass detail",
      href: `/services/${services[1]?.slug || "vastu-dosh-nivaran"}`,
    },
    {
      num: "03",
      title: "Vastu Products",
      shortDesc:
        "Traditional geometric yantras, pyramids, and directional strips selected on an enquiry basis.",
      imageUrl: "/images/service-products.jpg",
      imageAlt: "Traditional brushed brass Vastu directional instrument",
      href: "/products",
    },
    {
      num: "04",
      title: services[2]?.title || "Energy Vastu",
      shortDesc:
        services[2]?.short_description ||
        "Traditional space energy assessment focused on calm, clarity, and balanced built environments.",
      imageUrl: services[2]?.image_url || "/images/service-energy-vastu.jpg",
      imageAlt: "Calm courtyard greenery bathed in natural morning sunlight",
      href: `/services/${services[2]?.slug || "energy-vastu"}`,
    },
    {
      num: "05",
      title: services[3]?.title || "Colour Vastu",
      shortDesc:
        services[3]?.short_description ||
        "Room-wise and direction-aligned colour recommendations suited to natural light and function.",
      imageUrl: services[3]?.image_url || "/images/service-colour-vastu.jpg",
      imageAlt: "Curated architectural colour swatches and material palette samples",
      href: `/services/${services[3]?.slug || "colour-vastu"}`,
    },
    {
      num: "06",
      title: services[4]?.title || "Advanced Remedies",
      shortDesc:
        services[4]?.short_description ||
        "Customized non-structural remedial planning for complex residential, commercial, or industrial plans.",
      imageUrl: services[4]?.image_url || "/images/service-advanced-remedies.jpg",
      imageAlt: "Precision brass drafting and measurement calipers on architectural stone",
      href: `/services/${services[4]?.slug || "advanced-remedies"}`,
    },
  ];

  const hasApprovedCaseStudies = settings.show_case_studies && caseStudies.length > 0;
  const hasApprovedTestimonials = settings.show_testimonials && testimonials.length > 0;
  const displayedFaqs = faqs.slice(0, 5);
  const displayedProducts = products.slice(0, 3);
  const displayedCategories = productCategories.slice(0, 5);

  return (
    <>
      {/* 02. Immersive 3-Slide Architectural Hero */}
      <HeroSlider />

      {/* 03. Introduction — Balanced Photography & Concise Thesis */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="nv-eyebrow text-[#125D60]">About Natural Vastu</p>
              <h2 className="nv-editorial-h2 mt-3 text-[#1D211F]">
                A deeper understanding of spaces.
              </h2>
              <p className="nv-prose mt-5">
                Natural Vastu brings traditional Vastu knowledge and personalized
                guidance to residential, commercial and industrial environments.
              </p>
              <div className="mt-7">
                <Link href="/about" className="group nv-link">
                  <span>About Natural Vastu</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-12 items-end gap-4 lg:col-span-7">
              <div className="relative col-span-8 aspect-[4/3] overflow-hidden bg-[#E8E5DE]">
                <Image
                  src="/images/about-interior.jpg"
                  alt="Sunlit residential interior framed in warm timber and courtyard greenery"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 64vw, 38vw"
                />
              </div>
              <div className="relative col-span-4 aspect-[3/4] overflow-hidden bg-[#E8E5DE]">
                <Image
                  src="/images/about-detail.jpg"
                  alt="Warm natural timber joinery and calm architectural corridor"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 30vw, 18vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Spaces We Serve — Asymmetric Architectural Collection */}
      <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-16 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12">
            <div>
              <p className="nv-eyebrow">Spaces We Serve</p>
              <h2 className="nv-h2 mt-2 text-[#1D211F]">
                Different spaces. Thoughtful guidance.
              </h2>
            </div>
            <Link href="/spaces/residential" className="group nv-link">
              <span>Explore by property type</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <SpacesShowcase segments={segments} />
        </div>
      </section>

      {/* 05. Our Expertise — Interactive Numbered Service Index */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12">
            <div>
              <p className="nv-eyebrow">Our Expertise</p>
              <h2 className="nv-h2 mt-2 text-[#1D211F]">Consultancy services</h2>
            </div>
            <Link href="/services" className="group nv-link">
              <span>View all services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ServiceExplorer items={serviceExplorerItems} />
        </div>
      </section>

      {/* 06. Experience & Credibility — Warm Neutral Strip */}
      <section className="border-b border-[#D9DEDA] bg-[#E8E5DE]/55">
        <div className="nv-container">
          <div className="grid grid-cols-2 divide-[#D9DEDA] md:grid-cols-4 md:divide-x">
            <div className="border-r border-b border-[#D9DEDA] py-6 pr-4 md:border-r-0 md:border-b-0 md:pr-6">
              <p className="font-editorial text-[28px] leading-none text-[#1D211F]">
                {settings.experience_years_label} years
              </p>
              <p className="mt-1.5 text-[13px] text-[#626A65]">
                Study, research and practical experience
              </p>
            </div>
            <div className="border-b border-[#D9DEDA] py-6 pl-4 md:border-b-0 md:px-6">
              <p className="font-editorial text-[28px] leading-none text-[#1D211F]">
                Since {settings.journey_start_year}
              </p>
              <p className="mt-1.5 text-[13px] text-[#626A65]">
                Journey into Astrology and Vastu
              </p>
            </div>
            <div className="border-r border-[#D9DEDA] py-6 pr-4 md:border-r-0 md:px-6">
              <p className="font-editorial text-[28px] leading-none text-[#1D211F]">
                Full spectrum
              </p>
              <p className="mt-1.5 text-[13px] text-[#626A65]">
                Residential, commercial and industrial consultancy
              </p>
            </div>
            <div className="py-6 pl-4 md:pl-6">
              <p className="font-editorial text-[28px] leading-none text-[#1D211F]">
                Tailored remedies
              </p>
              <p className="mt-1.5 text-[13px] text-[#626A65]">
                Personalized guidance without unnecessary demolition
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 07. Consultation Process — Structured 4-Stage Sequence */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-22">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <div>
              <p className="nv-eyebrow">Consultation Process</p>
              <h2 className="nv-h2 mt-2 text-[#1D211F]">Your consultation journey.</h2>
            </div>
            <Link href="/book-consultation" className="group nv-link">
              <span>Book a consultation</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ConsultationProcess />
        </div>
      </section>

      {/* 08. Visual Gallery — Spaces & Inspiration (with Lightbox) */}
      <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-16 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12">
            <div>
              <p className="nv-eyebrow">Spaces &amp; Inspiration</p>
              <h2 className="nv-h2 mt-2 text-[#1D211F]">
                Materiality, daylight and proportion.
              </h2>
            </div>
            <p className="max-w-sm text-[13.5px] text-[#626A65]">
              Select any photograph to view architectural composition details.
            </p>
          </div>

          <VisualGallery />
        </div>
      </section>

      {/* 09. Meet the Founder — Typography-Led Feature */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="border-t border-b border-[#D9DEDA] bg-[#F7F6F2] p-6 sm:p-8 lg:col-span-6 lg:border lg:p-10">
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

            <div className="lg:col-span-6 lg:pt-2">
              <p className="nv-eyebrow text-[#125D60]">Meet the Founder</p>
              <h2 className="nv-editorial-h2 mt-3 text-[#1D211F]">
                Knowledge built through years of practice.
              </h2>

              <p className="mt-4 text-[14.5px] font-medium text-[#125D60]">
                {settings.founder_name} · {settings.founder_qualification} ·{" "}
                {settings.founder_profession}
              </p>

              <p className="nv-prose mt-4">
                Since {settings.journey_start_year}, {settings.founder_name} has
                dedicated himself to the study, research, and practical application
                of Vedic Vastu and Astrology alongside teaching and mentoring
                aspiring practitioners.
              </p>

              <div className="mt-7">
                <Link href="/about/ajay-gaurh" className="group nv-link">
                  <span>Meet our founder</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Vastu Products — Enquiry Gallery */}
      {settings.show_products_on_home && (
        <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-16 lg:py-24">
          <div className="nv-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="nv-eyebrow">Vastu Products</p>
                <h2 className="nv-h2 mt-2 text-[#1D211F]">
                  Traditional remedies on enquiry.
                </h2>
                <p className="nv-prose mt-4">
                  Explore approved categories including yantras, pyramids, Vastu
                  strips, and specialized non-structural correction solutions.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
                  {displayedCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/products?category=${encodeURIComponent(cat.slug)}`}
                      className="border-b border-[#D9DEDA] pb-0.5 font-medium text-[#1D211F] transition-colors hover:border-[#125D60] hover:text-[#125D60]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>

                <div className="mt-8">
                  <Link href="/products" className="group nv-link">
                    <span>Explore full catalogue</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] bg-white lg:col-span-7">
                {displayedProducts.map((product, idx) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group flex flex-col justify-between gap-4 px-5 py-6 transition-colors hover:bg-[#E8E5DE]/35 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] sm:flex-row sm:items-center sm:px-7"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-editorial text-[19px] text-[#626A65] tabular-nums">
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="text-[12px] tracking-wide text-[#125D60] uppercase">
                          {product.category_name || "Remedy Product"}
                        </p>
                        <h3 className="mt-1 text-[18px] font-medium text-[#1D211F] group-hover:text-[#125D60]">
                          {product.name}
                        </h3>
                        <p className="mt-1 max-w-md text-[13.5px] text-[#626A65]">
                          {product.short_description}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-[#1D211F] group-hover:text-[#125D60]">
                      <span>
                        {product.show_price && product.optional_price
                          ? `₹${product.optional_price}`
                          : "Enquire"}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 11. Interactive Vastu Experience — Explore Your Space */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <div>
              <p className="nv-eyebrow">Interactive Guide</p>
              <h2 className="nv-h2 mt-2 text-[#1D211F]">Explore your space.</h2>
            </div>
            <Link href="/services/vastu-visit" className="group nv-link">
              <span>How assessments work</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <DirectionExplorer />
        </div>
      </section>

      {/* Optional Case Studies & Testimonials (strictly hidden unless approved records exist) */}
      {hasApprovedCaseStudies && (
        <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-16 lg:py-20">
          <div className="nv-container">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="nv-h2 text-[#1D211F]">Documented spaces.</h2>
              <Link href="/case-studies" className="group nv-link">
                <span>View case studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {caseStudies.slice(0, 3).map((cs) => (
                <Link
                  key={cs.id}
                  href="/case-studies"
                  className="group border border-[#D9DEDA] bg-white"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={cs.cover_image_url || "/images/space-residential.jpg"}
                      alt={cs.title}
                      fill
                      className="object-cover"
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
        <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-20">
          <div className="nv-container">
            <h2 className="nv-h2 text-[#1D211F]">Client experiences.</h2>
            <div className="mt-8 grid grid-cols-1 border-t border-l border-[#D9DEDA] bg-white md:grid-cols-3">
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

      {/* 12 & 14. Learning and Insights Editorial Spread */}
      {(settings.show_courses_on_home || articles.length > 0) && (
        <section className="border-b border-[#D9DEDA] bg-[#F7F6F2] py-16 lg:py-24">
          <div className="nv-container">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              {settings.show_courses_on_home && (
                <div className="lg:col-span-5">
                  <p className="nv-eyebrow">Learning &amp; Education</p>
                  <h2 className="nv-h2 mt-2 text-[#1D211F]">
                    Learn with Natural Vastu.
                  </h2>
                  <p className="nv-prose mt-3">
                    Study Vedic Vastu and Astrology fundamentals with{" "}
                    {settings.founder_name} through structured mentorship.
                  </p>

                  <Link
                    href="/courses"
                    className="group mt-6 block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8E5DE]">
                      <Image
                        src={courses[0]?.image_url || "/images/course-vastu-study.jpg"}
                        alt="Architectural study desk with timber scale model and reference texts"
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    </div>
                  </Link>

                  <div className="mt-5">
                    <Link href="/courses" className="group nv-link">
                      <span>Explore learning</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              )}

              {articles.length > 0 && (
                <div className={settings.show_courses_on_home ? "lg:col-span-7" : "lg:col-span-12"}>
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="nv-eyebrow">Editorial Insights</p>
                      <h2 className="nv-h2 mt-2 text-[#1D211F]">
                        Perspectives on space.
                      </h2>
                    </div>
                    <Link href="/insights" className="group nv-link">
                      <span>All articles</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <div className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] bg-white px-5 sm:px-7">
                    {articles.map((article) => (
                      <Link
                        key={article.id}
                        href={`/insights/${article.slug}`}
                        className="group flex flex-col gap-5 py-5 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] sm:flex-row sm:items-center"
                      >
                        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#E8E5DE] sm:w-40">
                          <Image
                            src={article.cover_image_url}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            sizes="(max-width: 640px) 92vw, 160px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11.5px] font-medium tracking-wider text-[#125D60] uppercase">
                            {article.category_name || "Insights"} ·{" "}
                            {article.reading_time_minutes} min read
                          </p>
                          <h3 className="mt-1.5 text-[18px] font-medium leading-snug text-[#1D211F] transition-colors group-hover:text-[#125D60]">
                            {article.title}
                          </h3>
                        </div>
                        <ArrowUpRight
                          className="hidden h-4 w-4 shrink-0 text-[#626A65] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#125D60] sm:block"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Compact FAQ */}
      {displayedFaqs.length > 0 && (
        <section className="bg-white py-16 lg:py-22">
          <div className="nv-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="nv-eyebrow">Questions</p>
                <h2 className="nv-h2 mt-2 text-[#1D211F]">Common queries</h2>
                <div className="mt-6">
                  <Link href="/faq" className="group nv-link">
                    <span>View all questions</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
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

      {/* 15. Embedded Homepage Consultation Form */}
      <HomeConsultationSection services={services.map((s) => s.title)} />
    </>
  );
}
