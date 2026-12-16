import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ConsultationProcess } from "@/components/home/ConsultationProcess";
import { DirectionExplorer } from "@/components/home/DirectionExplorer";
import { ExperienceStrip } from "@/components/home/ExperienceStrip";
import { HomeConsultationSection } from "@/components/home/HomeConsultationSection";
import {
  ServiceExplorer,
  type ServiceExplorerItem,
} from "@/components/home/ServiceExplorer";
import { SpacesShowcase } from "@/components/home/SpacesShowcase";
import { VisualGallery } from "@/components/home/VisualGallery";
import { HeroDepthStage } from "@/components/motion/HeroDepthStage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ParallaxMedia } from "@/components/motion/ParallaxMedia";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { FounderVisual } from "@/components/shared/FounderVisual";
import { LinkButton } from "@/components/ui/Button";
import {
  getWebsiteSettings,
  listArticles,
  listCaseStudies,
  listCourses,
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

  const serviceExplorerItems: ServiceExplorerItem[] = [
    {
      num: "01",
      title: services[0]?.title || "Vastu Visit",
      shortDesc:
        services[0]?.short_description ||
        "On-site evaluation of layout proportions, directional alignment, daylight, and spatial flow.",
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
  const displayedProducts = products.slice(0, 3);
  const displayedCategories = productCategories.slice(0, 5);

  return (
    <>
      {/* Section 01: Photography-Led Architectural Hero (5-col text / 7-col photograph) */}
      <section className="w-full overflow-hidden border-b border-[#D9DEDA] bg-[#F8F7F4]">
        <HeroDepthStage
          textSlot={
            <div className="max-w-[560px]">
              <p className="nv-eyebrow nv-hero-step-1">
                {settings.company_name}
              </p>

              <h1 className="nv-hero-heading nv-hero-step-2 mt-4 text-[#202422]">
                Spaces feel different when they are understood better.
              </h1>

              <p className="nv-hero-step-3 mt-5 max-w-[500px] text-[15.5px] leading-relaxed text-[#626A65] sm:text-[16.5px]">
                Personalized Vastu and Astrology consultancy for residential,
                commercial and industrial environments.
              </p>

              <div className="nv-hero-step-4 mt-8 flex flex-wrap items-center gap-3">
                <LinkButton href="/book-consultation" variant="primary" arrow="up-right">
                  Book a Consultation
                </LinkButton>
                <LinkButton href="/services" variant="secondary">
                  Explore Our Expertise
                </LinkButton>
              </div>

              <div className="nv-hero-step-4 mt-10 border-t border-[#D9DEDA] pt-4 text-[13px] text-[#626A65]">
                {settings.city}, {settings.state} · Since {settings.journey_start_year} · Non-demolition remedies
              </div>
            </div>
          }
          imageSlot={
            <Image
              src={settings.hero_image_url || "/images/hero-indian-home.jpg"}
              alt="Contemporary Indian residence in natural sandstone, timber louvers, and sunlit greenery"
              fill
              className="nv-hero-reveal object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority
              fetchPriority="high"
            />
          }
        />
      </section>

      {/* Section 02: Brand Introduction (12-column editorial layout: 5 + 3 + 4 with detail crop) */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <p className="nv-eyebrow">Perspective</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">
                Understanding spaces differently.
              </h2>
            </Reveal>

            <Reveal delayMs={70} className="lg:col-span-3">
              <p className="nv-prose">
                Natural Vastu approaches each property through its orientation,
                daylight, functional layout, and individual requirements, pairing
                traditional principles with practical consultation.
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
            </Reveal>

            <div className="relative lg:col-span-4">
              <ImageReveal
                delayMs={60}
                className="relative aspect-[3/4] w-full border border-[#D9DEDA] bg-[#EAE8E2]"
              >
                <Image
                  src="/images/about-interior.jpg"
                  alt="Sunlit residential interior with timber ceiling beams and courtyard greenery"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 92vw, 32vw"
                />
              </ImageReveal>

              {/* Subtle overlapping architectural detail crop (<= 48px overlap on desktop) */}
              <ParallaxMedia
                maxShiftPx={24}
                className="hidden lg:block lg:absolute lg:-bottom-10 lg:-left-12 lg:z-10 lg:w-44"
              >
                <ImageReveal
                  delayMs={150}
                  className="relative aspect-square w-full border border-[#D9DEDA] bg-white shadow-[0_12px_32px_rgba(32,36,34,0.08)]"
                >
                  <Image
                    src="/images/about-detail.jpg"
                    alt="Warm natural timber joinery along a sunlit interior corridor"
                    fill
                    className="object-cover"
                    sizes="180px"
                  />
                </ImageReveal>
              </ParallaxMedia>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Spaces We Serve (3 expanding architectural panels) */}
      <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-14 lg:py-22">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <div>
              <p className="nv-eyebrow">Property Contexts</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">Spaces we serve</h2>
            </div>
            <Link href="/spaces/residential" className="group nv-link">
              <span>Explore by property type</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <SpacesShowcase segments={segments} />
        </div>
      </section>

      {/* Section 04: Our Expertise (Left 45% Photo + Right 55% 01-06 Numbered List) */}
      <section className="border-b border-[#D9DEDA] bg-[#EAE8E2]/45 py-16 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12">
            <div>
              <p className="nv-eyebrow">Advisory Scope</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">Our expertise</h2>
            </div>
            <Link href="/services" className="group nv-link">
              <span>View all services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ServiceExplorer items={serviceExplorerItems} />
        </div>
      </section>

      {/* Section 05: Experience & Credibility (Verified facts, no animated counters) */}
      <section className="border-b border-[#D9DEDA] bg-white">
        <div className="nv-container">
          <ExperienceStrip
            experienceYearsLabel={settings.experience_years_label}
            journeyStartYear={settings.journey_start_year}
          />
        </div>
      </section>

      {/* Section 06: Founder */}
      <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <ImageReveal variant="portrait" className="lg:col-span-5">
              <FounderVisual
                founderName={settings.founder_name}
                qualification={settings.founder_qualification}
                profession={settings.founder_profession}
                journeyStartYear={settings.journey_start_year}
                experienceYearsLabel={settings.experience_years_label}
                photoUrl={settings.founder_photo_url}
                photoApproved={settings.founder_photo_approved}
              />
            </ImageReveal>

            <Reveal delayMs={80} className="lg:col-span-7">
              <p className="nv-eyebrow">Founder</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">
                Guided by experience and study.
              </h2>

              <p className="mt-3 text-[15px] font-medium text-[#125D60]">
                {settings.founder_name} · {settings.founder_qualification} ·{" "}
                {settings.founder_profession}
              </p>

              <p className="nv-prose mt-4">
                Since {settings.journey_start_year}, {settings.founder_name} has
                combined structured analytical training with over{" "}
                {settings.experience_years_label} years of Vastu and Astrology
                research, consultation, and mentoring across homes, offices, and
                industrial facilities.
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 07: Consultation Process (Scroll-linked horizontal/vertical timeline) */}
      <section className="border-b border-[#D9DEDA] bg-white py-14 lg:py-22">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <div>
              <p className="nv-eyebrow">Workflow</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">How a consultation works</h2>
            </div>
            <Link href="/book-consultation" className="group nv-link">
              <span>Book a Consultation</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ConsultationProcess />
        </div>
      </section>

      {/* Section 08: Signature 8-Direction Explorer */}
      <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-16 lg:py-24">
        <div className="nv-container">
          <Reveal
            distance="sm"
            className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10"
          >
            <div>
              <p className="nv-eyebrow">Orientation Guide</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">Explore your space.</h2>
              <p className="nv-prose mt-2">
                Inspect traditional Vastu orientation principles across all eight compass directions.
              </p>
            </div>
            <Link href="/services/vastu-visit" className="group nv-link">
              <span>Request a floor plan audit</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <DirectionExplorer />
        </div>
      </section>

      {/* Section 09: Spaces & Perspective Gallery (Asymmetric 2-column grid) */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <Reveal
            distance="sm"
            className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12"
          >
            <div>
              <p className="nv-eyebrow">Material &amp; Light</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">Spaces &amp; Perspective</h2>
              <p className="nv-prose mt-2">
                Architectural materiality, daylight proportion, and studio tools.
              </p>
            </div>
          </Reveal>

          <VisualGallery />
        </div>
      </section>

      {/* Section 10: Vastu Products */}
      {settings.show_products_on_home && (
        <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-16 lg:py-22">
          <div className="nv-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-5">
                <p className="nv-eyebrow">Enquiry Catalogue</p>
                <h2 className="nv-h2 mt-2 text-[#202422]">Vastu products</h2>
                <p className="nv-prose mt-4">
                  Traditional yantras, pyramids, directional strips, and specialized
                  remedies curated on an enquiry basis suited to your space.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13.5px]">
                  {displayedCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/products?category=${encodeURIComponent(cat.slug)}`}
                      className="border-b border-[#D9DEDA] pb-0.5 font-medium text-[#202422] transition-colors duration-150 hover:border-[#125D60] hover:text-[#125D60]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>

                <div className="mt-8">
                  <Link href="/products" className="group nv-link">
                    <span>Explore full catalogue</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>

              <StaggerGroup
                staggerMs={65}
                className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] bg-white lg:col-span-7"
              >
                {displayedProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group flex flex-col justify-between gap-5 bg-white px-4 py-5 transition-colors hover:bg-[#F8F7F4]/70 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] sm:flex-row sm:items-center sm:px-6"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2] sm:w-28">
                        <Image
                          src={product.image_url}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                          sizes="(max-width: 640px) 92vw, 120px"
                        />
                      </div>
                      <div>
                        <p className="text-[11.5px] font-medium tracking-wider text-[#626A65] uppercase">
                          {product.category_name || "Remedy Product"}
                        </p>
                        <h3 className="mt-1 text-[18px] font-medium text-[#202422] group-hover:text-[#125D60]">
                          {product.name}
                        </h3>
                        <p className="mt-1 max-w-md text-[14px] text-[#626A65]">
                          {product.short_description}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-medium text-[#125D60]">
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
              </StaggerGroup>
            </div>
          </div>
        </section>
      )}

      {/* Optional Verified Case Studies (hidden unless explicitly approved) */}
      {hasApprovedCaseStudies && (
        <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-14 lg:py-20">
          <div className="nv-container">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="nv-h2 text-[#202422]">Documented spaces</h2>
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
                    <h3 className="mt-1 text-[18px] font-medium text-[#202422]">
                      {cs.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Verified Testimonials (hidden unless explicitly approved) */}
      {hasApprovedTestimonials && (
        <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-14 lg:py-20">
          <div className="nv-container">
            <h2 className="nv-h2 text-[#202422]">Client experiences</h2>
            <div className="mt-8 grid grid-cols-1 border-t border-l border-[#D9DEDA] bg-white md:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <blockquote
                  key={t.id}
                  className="border-r border-b border-[#D9DEDA] p-6"
                >
                  <p className="text-[15px] leading-relaxed text-[#202422]">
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

      {/* Section 11: Learning & Insights (max 3 articles, image + category + title + arrow) */}
      {(settings.show_courses_on_home || articles.length > 0) && (
        <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-22">
          <div className="nv-container">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              {settings.show_courses_on_home && (
                <Reveal className="lg:col-span-5">
                  <p className="nv-eyebrow">Mentorship</p>
                  <h2 className="nv-h2 mt-2 text-[#202422]">Learning &amp; courses</h2>
                  <p className="nv-prose mt-3">
                    Study Vedic Vastu and Astrology fundamentals with{" "}
                    {settings.founder_name}.
                  </p>

                  <Link
                    href="/courses"
                    className="group mt-6 block overflow-hidden border border-[#D9DEDA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
                  >
                    <ImageReveal className="relative aspect-[16/10] w-full bg-[#EAE8E2]">
                      <Image
                        src={courses[0]?.image_url || "/images/course-vastu-study.jpg"}
                        alt="Architectural study table with wooden scale model and Vastu reference texts"
                        fill
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    </ImageReveal>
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
                </Reveal>
              )}

              {articles.length > 0 && (
                <div className={settings.show_courses_on_home ? "lg:col-span-7" : "lg:col-span-12"}>
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="nv-eyebrow">Reading</p>
                      <h2 className="nv-h2 mt-2 text-[#202422]">Insights</h2>
                    </div>
                    <Link href="/insights" className="group nv-link">
                      <span>All articles</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <div className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA]">
                    {articles.map((article) => (
                      <Link
                        key={article.id}
                        href={`/insights/${article.slug}`}
                        className="group flex flex-col gap-5 py-5 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] sm:flex-row sm:items-center"
                      >
                        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2] sm:w-40">
                          <Image
                            src={article.cover_image_url}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                            sizes="(max-width: 640px) 92vw, 160px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[12px] font-medium tracking-wider text-[#125D60] uppercase">
                            {article.category_name || "Insights"} ·{" "}
                            {article.reading_time_minutes} min read
                          </p>
                          <h3 className="mt-1.5 text-[18px] font-medium leading-snug text-[#202422] transition-colors group-hover:text-[#125D60]">
                            {article.title}
                          </h3>
                        </div>
                        <ArrowRight
                          className="hidden h-4 w-4 shrink-0 text-[#626A65] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#125D60] sm:block"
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

      {/* Section 12: Consultation Section */}
      <HomeConsultationSection services={services.map((s) => s.title)} />
    </>
  );
}
