import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { ConsultationCategories } from "@/components/home/ConsultationCategories";
import { ConsultationProcess } from "@/components/home/ConsultationProcess";
import { DirectionExplorer } from "@/components/home/DirectionExplorer";
import { EditorialTestimonials } from "@/components/home/EditorialTestimonials";
import { ExperienceStrip } from "@/components/home/ExperienceStrip";
import { HomeConsultationSection } from "@/components/home/HomeConsultationSection";
import {
  ServiceExplorer,
  type ServiceExplorerItem,
} from "@/components/home/ServiceExplorer";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { FounderVisual } from "@/components/shared/FounderVisual";
import { LinkButton } from "@/components/ui/Button";
import { PanchTatvaExplorer } from "@/components/vastu/PanchTatvaExplorer";
import { VastuHeroComposition } from "@/components/vastu/VastuHeroComposition";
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
        "Personalized assessment of a property through an on-site or floor-plan consultation.",
      imageUrl: services[0]?.image_url || "/images/service-vastu-visit.jpg",
      imageAlt: "Architectural floor plan and brushed brass directional compass",
      href: `/services/${services[0]?.slug || "vastu-visit"}`,
    },
    {
      num: "02",
      title: services[1]?.title || "Vastu Dosh Nivaran",
      shortDesc:
        "Practical non-demolition guidance regarding concerns identified through traditional Vastu assessment.",
      imageUrl: services[1]?.image_url || "/images/service-dosh-nivaran.jpg",
      imageAlt: "Natural timber and travertine joinery meeting an inset brass strip",
      href: `/services/${services[1]?.slug || "vastu-dosh-nivaran"}`,
    },
    {
      num: "03",
      title: "Vastu Products",
      shortDesc:
        "Traditional geometric yantras, pyramids, and directional strips recommended on an enquiry basis.",
      imageUrl: "/images/service-products.jpg",
      imageAlt: "Traditional brushed brass Vastu directional compass instrument",
      href: "/products",
    },
    {
      num: "04",
      title: services[2]?.title || "Energy Vastu",
      shortDesc:
        "Understand traditional approaches to energy assessment and spatial balance.",
      imageUrl: services[2]?.image_url || "/images/service-energy-vastu.jpg",
      imageAlt: "Daylight and calm natural plant balance",
      href: `/services/${services[2]?.slug || "energy-vastu"}`,
    },
    {
      num: "05",
      title: services[3]?.title || "Colour Vastu",
      shortDesc:
        "Personalized guidance on colour selection aligned with directions and room activity.",
      imageUrl: services[3]?.image_url || "/images/service-colour-vastu.jpg",
      imageAlt: "Curated architectural colour swatches and material palette samples",
      href: `/services/${services[3]?.slug || "colour-vastu"}`,
    },
    {
      num: "06",
      title: services[4]?.title || "Advanced Remedies",
      shortDesc:
        "Individualized non-structural recommendations based on the consultant's detailed assessment.",
      imageUrl: services[4]?.image_url || "/images/service-advanced-remedies.jpg",
      imageAlt: "Precision brass measurement dividers on neutral stone",
      href: `/services/${services[4]?.slug || "advanced-remedies"}`,
    },
  ];

  const hasApprovedCaseStudies = settings.show_case_studies && caseStudies.length > 0;
  const hasApprovedTestimonials = settings.show_testimonials && testimonials.length > 0;
  const displayedProducts = products.slice(0, 3);
  const displayedCategories = productCategories.slice(0, 5);
  const leadArticle = articles[0] ?? null;
  const supportingArticles = articles.slice(1, 3);

  return (
    <>
      {/* Section 11: Unmistakably Vastu Editorial Split Hero */}
      <section className="border-b border-[#DDDCD4] bg-[#F8F6F0] py-10 lg:py-16">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Vastu Consultancy Proposition */}
            <div className="lg:col-span-5">
              <p className="nv-eyebrow nv-hero-step-1">
                VASTU SHASTRA · PERSONALIZED CONSULTANCY
              </p>

              <h1 className="nv-hero-heading nv-hero-step-2 mt-4 text-[#202622]">
                Every direction has a meaning.
              </h1>

              <p className="nv-hero-step-3 mt-5 max-w-[46ch] text-[15.5px] leading-relaxed text-[#646B65] sm:text-[17px]">
                Discover a more thoughtful understanding of your space through
                traditional Vastu principles and personalized expert guidance.
              </p>

              <div className="nv-hero-step-4 mt-8 flex flex-wrap items-center gap-3.5">
                <LinkButton href="/book-consultation" variant="primary" arrow="up-right">
                  Book a Consultation
                </LinkButton>
                <LinkButton href="/services" variant="secondary" arrow="right">
                  Explore Vastu Services
                </LinkButton>
              </div>

              <div className="nv-hero-step-4 mt-9 flex items-center justify-between border-t border-[#DDDCD4] pt-4 text-[13px] text-[#646B65]">
                <span>
                  Led by {settings.founder_name} (MCA) · {settings.city}
                </span>
                <a
                  href="#directions"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#125D60] hover:text-[#173C3B]"
                >
                  <span>Explore Directions</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Interactive Vastu Compass + Floor Plan Composition */}
            <div className="lg:col-span-7">
              <VastuHeroComposition />
            </div>
          </div>
        </div>
      </section>

      {/* Section 12: Compact Credibility Strip */}
      <section className="border-b border-[#DDDCD4] bg-white">
        <div className="nv-container">
          <ExperienceStrip
            experienceYearsLabel={settings.experience_years_label}
            journeyStartYear={settings.journey_start_year}
          />
        </div>
      </section>

      {/* Section 13: Introduction to Natural Vastu */}
      <section className="border-b border-[#DDDCD4] bg-[#F8F6F0] py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <p className="nv-eyebrow">Natural Vastu Philosophy</p>
              <h2 className="nv-h2 mt-2 text-[#202622]">
                Understanding the relationship between you and your space.
              </h2>

              <p className="nv-prose mt-4">
                Natural Vastu approaches every residence, workplace, and industrial
                site through traditional Vastu Shastra and Vedic Astrology. Rather than
                relying on fear-based claims or structural demolition, we examine true
                directional alignment, five-element balance, and practical daily usage.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Link href="/about" className="group nv-link">
                  <span>About Natural Vastu</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                    aria-hidden="true"
                  />
                </Link>
                <Link href="/astrology" className="group nv-link">
                  <span>Astrology Consultancy</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-12 items-center gap-5 lg:col-span-6">
              <ImageReveal className="col-span-8 aspect-[4/3] border border-[#DDDCD4] bg-[#E9E2D5]">
                <Image
                  src="/images/service-dosh-nivaran.jpg"
                  alt="Natural honed stone, timber joinery, and flush brass inlay illustrating non-demolition Vastu remedies"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 64vw, 34vw"
                />
              </ImageReveal>

              {/* Small architectural directional motif card */}
              <div className="col-span-4 border border-[#DDDCD4] bg-white p-4 text-center">
                <svg
                  viewBox="0 0 100 100"
                  className="mx-auto h-20 w-20"
                  aria-hidden="true"
                >
                  <rect x="10" y="10" width="80" height="80" fill="#F8F6F0" stroke="#DDDCD4" strokeWidth="1" />
                  <circle cx="50" cy="50" r="28" fill="none" stroke="#A68A55" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="50" y1="16" x2="50" y2="84" stroke="#125D60" strokeWidth="1.2" />
                  <line x1="16" y1="50" x2="84" y2="50" stroke="#125D60" strokeWidth="1.2" />
                  <polygon points="50,18 46,27 54,27" fill="#125D60" />
                </svg>
                <p className="mt-2.5 text-[11.5px] font-semibold tracking-wider text-[#202622] uppercase">
                  16 Zones
                </p>
                <p className="mt-0.5 text-[11px] text-[#646B65]">
                  Directional Mapping
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 14: Signature Interactive Vastu Direction Explorer */}
      <section id="directions" className="border-b border-[#DDDCD4] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <Reveal
            distance="sm"
            className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12"
          >
            <div>
              <p className="nv-eyebrow">Eight Directions</p>
              <h2 className="nv-h2 mt-2 text-[#202622]">
                Every direction tells a different story.
              </h2>
              <p className="nv-prose mt-2">
                Explore traditional directional associations across the eight cardinal
                and ordinal sectors of a built plan.
              </p>
            </div>
            <Link href="/services/vastu-visit" className="group nv-link">
              <span>Request a Floor Plan Review</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <DirectionExplorer />
        </div>
      </section>

      {/* Section 15: Panch Tatva (Five Elements in Vastu Tradition) */}
      <section className="border-b border-[#DDDCD4] bg-[#E9E2D5]/45 py-16 lg:py-24">
        <div className="nv-container">
          <Reveal
            distance="sm"
            className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12"
          >
            <div>
              <p className="nv-eyebrow">Panch Tatva</p>
              <h2 className="nv-h2 mt-2 text-[#202622]">
                Five traditional elements of spatial balance.
              </h2>
              <p className="nv-prose mt-2">
                Select an element below to understand its traditional Vastu role and how
                it is reviewed across your layout.
              </p>
            </div>
          </Reveal>

          <PanchTatvaExplorer />
        </div>
      </section>

      {/* Section 16: Main Vastu Services */}
      <section className="border-b border-[#DDDCD4] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12">
            <div>
              <p className="nv-eyebrow">Vastu Services</p>
              <h2 className="nv-h2 mt-2 text-[#202622]">
                Expert guidance for your space.
              </h2>
            </div>
            <Link href="/services" className="group nv-link">
              <span>View all services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ServiceExplorer items={serviceExplorerItems} />
        </div>
      </section>

      {/* Section 17: Consultation Categories (Consultation-first floor-plan linework) */}
      <section className="border-b border-[#DDDCD4] bg-[#F8F6F0] py-16 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <div>
              <p className="nv-eyebrow">Who We Advise</p>
              <h2 className="nv-h2 mt-2 text-[#202622]">
                Consultancy across property categories.
              </h2>
            </div>
            <Link href="/book-consultation" className="group nv-link">
              <span>Discuss your property</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ConsultationCategories segments={segments} />
        </div>
      </section>

      {/* Section 18: Founder Section */}
      <section className="border-b border-[#DDDCD4] bg-white py-16 lg:py-24">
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

            <Reveal delayMs={60} className="lg:col-span-7">
              <p className="nv-eyebrow">Principal Consultant</p>
              <h2 className="nv-h2 mt-2 text-[#202622]">
                Meet the mind behind Natural Vastu.
              </h2>

              <p className="mt-3 text-[15px] font-semibold text-[#125D60]">
                {settings.founder_name} · {settings.founder_qualification} ·{" "}
                {settings.founder_profession}
              </p>

              <p className="nv-prose mt-4">
                Since {settings.journey_start_year}, {settings.founder_name} has
                combined analytical engineering clarity with over{" "}
                {settings.experience_years_label} years of study, research, and
                consultation across Vedic Vastu, Advanced Vastu, Energy &amp; Aroma
                Vastu, Parashari Astrology, Bhrigu Nandi Nadi, and Nakshatra Nadi.
              </p>
              <p className="nv-prose mt-3">
                Alongside private residential, commercial, and industrial consultations,
                he brings over 8 years of teaching experience across offline and online
                mentorship batches.
              </p>

              <div className="mt-7 flex flex-wrap gap-6">
                <Link href="/about" className="group nv-link">
                  <span>Read full story &amp; journey</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                    aria-hidden="true"
                  />
                </Link>
                <Link href="/astrology" className="group nv-link">
                  <span>Explore Astrology guidance</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 19: Consultation Process */}
      <section className="border-b border-[#DDDCD4] bg-[#F8F6F0] py-14 lg:py-22">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <div>
              <p className="nv-eyebrow">Consultation Process</p>
              <h2 className="nv-h2 mt-2 text-[#202622]">
                Your journey towards understanding your space.
              </h2>
            </div>
            <Link href="/book-consultation" className="group nv-link">
              <span>Start Enquiry</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ConsultationProcess />
        </div>
      </section>

      {/* Section 20: Vastu Products */}
      {settings.show_products_on_home && (
        <section className="border-b border-[#DDDCD4] bg-white py-16 lg:py-22">
          <div className="nv-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-5">
                <p className="nv-eyebrow">Vastu Remedies &amp; Instruments</p>
                <h2 className="nv-h2 mt-2 text-[#202622]">Vastu products</h2>
                <p className="nv-prose mt-4">
                  Traditional yantras, pyramids, and directional strips recommended on an
                  enquiry basis suited to your floor plan.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13.5px]">
                  {displayedCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/products?category=${encodeURIComponent(cat.slug)}`}
                      className="border-b border-[#DDDCD4] pb-0.5 font-medium text-[#202622] transition-colors duration-150 hover:border-[#125D60] hover:text-[#125D60]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>

                <div className="mt-8">
                  <Link href="/products" className="group nv-link">
                    <span>Explore full catalogue</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>

              <StaggerGroup
                staggerMs={65}
                className="divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4] lg:col-span-7"
              >
                {displayedProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group flex flex-col justify-between gap-5 py-5 transition-colors hover:bg-[#F8F6F0] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] sm:flex-row sm:items-center sm:px-4"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border border-[#DDDCD4] bg-[#E9E2D5] sm:w-32">
                        <Image
                          src={product.image_url}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                          sizes="(max-width: 640px) 92vw, 140px"
                        />
                      </div>
                      <div>
                        <p className="text-[11.5px] font-medium tracking-wider text-[#646B65] uppercase">
                          {product.category_name || "Vastu Remedy"} · Available on Enquiry
                        </p>
                        <h3 className="mt-1 text-[18px] font-semibold text-[#202622] group-hover:text-[#125D60]">
                          {product.name}
                        </h3>
                        <p className="mt-1 max-w-md text-[14px] text-[#646B65]">
                          {product.short_description}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#125D60]">
                      <span>
                        {product.show_price && product.optional_price
                          ? `INR ${product.optional_price.toLocaleString("en-IN")}`
                          : "Enquire"}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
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

      {/* Section 21: Learning & Education */}
      {settings.show_courses_on_home && (
        <section className="border-b border-[#DDDCD4] bg-[#E9E2D5]/45 py-16 lg:py-24">
          <div className="nv-container">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <Link
                  href="/courses"
                  className="group block overflow-hidden border border-[#DDDCD4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
                >
                  <ImageReveal className="relative aspect-[16/10] w-full bg-[#E9E2D5]">
                    <Image
                      src={courses[0]?.image_url || "/images/course-vastu-study.jpg"}
                      alt="Vastu study desk with wooden layout model, brass compass, and traditional reference books"
                      fill
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                  </ImageReveal>
                </Link>
              </div>

              <Reveal delayMs={60} className="lg:col-span-6">
                <p className="nv-eyebrow">Learning &amp; Mentorship</p>
                <h2 className="nv-h2 mt-2 text-[#202622]">
                  Understand Vastu beyond the surface.
                </h2>
                <p className="nv-prose mt-4">
                  Guided by {settings.founder_name} with over 8 years of offline and
                  online teaching experience, explore structured Vastu Professional
                  Courses (Beginner, Advance, and Professional) alongside Astrology and
                  Nadi mentorship.
                </p>

                {courses.length > 0 && (
                  <ul className="mt-6 divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4]">
                    {courses.map((course) => (
                      <li key={course.id}>
                        <Link
                          href={`/courses/${course.slug}`}
                          className="group flex items-center justify-between gap-4 py-3.5 text-[15px] font-medium text-[#202622] transition-colors hover:text-[#125D60]"
                        >
                          <span>{course.title}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-[#646B65] transition-transform duration-180 group-hover:translate-x-[4px] group-hover:text-[#125D60]"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-7 flex flex-wrap gap-5">
                  <Link href="/courses" className="group nv-link">
                    <span>Explore Courses &amp; Curriculum</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link href="/insights" className="group nv-link">
                    <span>Read Educational Articles</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Section 22: Verified Case Studies & Testimonials (only rendered if approved entries exist) */}
      {hasApprovedCaseStudies && (
        <section className="border-b border-[#DDDCD4] bg-white py-14 lg:py-20">
          <div className="nv-container">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="nv-h2 text-[#202622]">Documented consultations</h2>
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
                  className="group border border-[#DDDCD4] bg-white p-6"
                >
                  <p className="text-[12px] text-[#125D60]">{cs.property_segment}</p>
                  <h3 className="mt-1 text-[18px] font-medium text-[#202622]">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#646B65]">{cs.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {hasApprovedTestimonials && (
        <section className="border-b border-[#DDDCD4] bg-[#F8F6F0] py-14 lg:py-20">
          <div className="nv-container">
            <p className="nv-eyebrow mb-4">Client Experiences</p>
            <EditorialTestimonials testimonials={testimonials} />
          </div>
        </section>
      )}

      {/* Section 23: Homepage Insights (Maximum 3 approved articles) */}
      {articles.length > 0 && (
        <section className="border-b border-[#DDDCD4] bg-white py-16 lg:py-24">
          <div className="nv-container">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12">
              <div>
                <p className="nv-eyebrow">Vastu Knowledge Hub</p>
                <h2 className="nv-h2 mt-2 text-[#202622]">Insights</h2>
              </div>
              <Link href="/insights" className="group nv-link">
                <span>All articles</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {leadArticle && (
                <article className="lg:col-span-7">
                  <Link
                    href={`/insights/${leadArticle.slug}`}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DDDCD4] bg-[#E9E2D5]">
                      <Image
                        src={leadArticle.cover_image_url}
                        alt={leadArticle.title}
                        fill
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                        sizes="(max-width: 1024px) 100vw, 56vw"
                      />
                    </div>
                    <div className="mt-5 border-t border-[#DDDCD4] pt-4">
                      <p className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase">
                        {leadArticle.category_name || "Insights"} ·{" "}
                        {leadArticle.reading_time_minutes} min read
                      </p>
                      <h3 className="nv-h3 mt-2 text-[#202622] transition-colors group-hover:text-[#125D60]">
                        {leadArticle.title}
                      </h3>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#125D60]">
                        <span>Read article</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </article>
              )}

              {supportingArticles.length > 0 && (
                <div className="divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4] lg:col-span-5">
                  {supportingArticles.map((article) => (
                    <article key={article.id}>
                      <Link
                        href={`/insights/${article.slug}`}
                        className="group flex flex-col gap-4 py-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] sm:flex-row sm:items-center lg:flex-col lg:items-start"
                      >
                        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border border-[#DDDCD4] bg-[#E9E2D5] sm:w-44 lg:w-full">
                          <Image
                            src={article.cover_image_url}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                            sizes="(max-width: 640px) 92vw, 38vw"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase">
                            {article.category_name || "Insights"} ·{" "}
                            {article.reading_time_minutes} min read
                          </p>
                          <h3 className="nv-h4 mt-1.5 text-[#202622] transition-colors group-hover:text-[#125D60]">
                            {article.title}
                          </h3>
                          <span className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#125D60]">
                            <span>Read article</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-180 group-hover:translate-x-[4px]"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Section 24: Deep Teal Consultation CTA & Quick Form */}
      <HomeConsultationSection services={services.map((s) => s.title)} />
    </>
  );
}
