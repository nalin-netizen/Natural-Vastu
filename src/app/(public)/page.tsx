import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ArchitecturalStory } from "@/components/home/ArchitecturalStory";
import { ConsultationProcess } from "@/components/home/ConsultationProcess";
import { DirectionExplorer } from "@/components/home/DirectionExplorer";
import { EditorialTestimonials } from "@/components/home/EditorialTestimonials";
import { ExperienceStrip } from "@/components/home/ExperienceStrip";
import { HeroSlider } from "@/components/home/HeroSlider";
import { HomeConsultationSection } from "@/components/home/HomeConsultationSection";
import {
  ServiceExplorer,
  type ServiceExplorerItem,
} from "@/components/home/ServiceExplorer";
import { SpacesShowcase } from "@/components/home/SpacesShowcase";
import { VisualGallery } from "@/components/home/VisualGallery";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ParallaxMedia } from "@/components/motion/ParallaxMedia";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup } from "@/components/motion/StaggerGroup";
import { FounderVisual } from "@/components/shared/FounderVisual";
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
  const leadArticle = articles[0] ?? null;
  const supportingArticles = articles.slice(1, 3);

  return (
    <>
      {/* 01: Full-Width 3-State Cinematic Architectural Hero */}
      <HeroSlider />

      {/* 02: Editorial Brand Statement */}
      <section
        id="introduction"
        className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-16 lg:py-26"
      >
        <div className="nv-container">
          <div className="grid grid-cols-1 items-end gap-8 border-b border-[#D9DEDA] pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-14">
            <Reveal className="lg:col-span-7">
              <p className="nv-eyebrow">Architecture · Direction · Harmony</p>
              <h2 className="nv-h1 mt-3 text-[#202422]">
                A deeper understanding of the spaces around us.
              </h2>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-5">
              <p className="nv-prose">
                Natural Vastu approaches every residence, workplace, and industrial
                site through its true cardinal orientation, natural light, functional
                proportion, and human routine, uniting classical Vastu Shastra and
                Vedic Astrology with practical, non-demolition consultation.
              </p>
              <div className="mt-6">
                <Link href="/about" className="group nv-link">
                  <span>About Natural Vastu</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <ImageReveal
                delayMs={40}
                className="relative aspect-[4/3] w-full border border-[#D9DEDA] bg-[#EAE8E2]"
              >
                <Image
                  src="/images/about-interior.jpg"
                  alt="Sunlit residential interior with timber ceiling beams and courtyard greenery"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 56vw"
                />
              </ImageReveal>
            </div>

            <div className="lg:col-span-5">
              <ParallaxMedia maxShiftPx={26}>
                <ImageReveal
                  delayMs={120}
                  className="relative aspect-[4/5] w-full border border-[#D9DEDA] bg-[#EAE8E2] lg:max-w-[420px] lg:ml-auto"
                >
                  <Image
                    src="/images/about-detail.jpg"
                    alt="Warm natural timber joinery along a sunlit interior corridor"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 34vw"
                  />
                </ImageReveal>
              </ParallaxMedia>
              <p className="mt-4 text-[13px] text-[#626A65] lg:ml-auto lg:max-w-[420px]">
                Natural timber, honed stone, and calibrated daylight across indoor
                transitions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03: Property Experience — "Every space is different." */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12">
            <div>
              <p className="nv-eyebrow">Property Contexts</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">
                Every space is different.
              </h2>
            </div>
            <Link href="/spaces/residential" className="group nv-link">
              <span>Explore by property type</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <SpacesShowcase segments={segments} />
        </div>
      </section>

      {/* 04: Custom Interactive Services Explorer */}
      <section className="border-b border-[#D9DEDA] bg-[#EAE8E2]/55 py-16 lg:py-24">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12">
            <div>
              <p className="nv-eyebrow">Advisory Scope</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">Our expertise</h2>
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

      {/* 05: Signature Interactive 8-Direction Vastu Explorer */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <Reveal
            distance="sm"
            className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12"
          >
            <div>
              <p className="nv-eyebrow">Orientation Schematic</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">
                Explore the directions of your space.
              </h2>
              <p className="nv-prose mt-2">
                Select any compass sector across the eight cardinal and ordinal zones to
                inspect traditional spatial considerations.
              </p>
            </div>
            <Link href="/services/vastu-visit" className="group nv-link">
              <span>Request a floor plan audit</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <DirectionExplorer />
        </div>
      </section>

      {/* 06: Scroll-Driven Architectural Storytelling (One Sticky Sequence on Desktop) */}
      <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-16 lg:py-26">
        <div className="nv-container">
          <Reveal
            distance="sm"
            className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-14"
          >
            <div>
              <p className="nv-eyebrow">Methodology</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">
                From spatial observation to practical balance.
              </h2>
            </div>
          </Reveal>

          <ArchitecturalStory />
        </div>
      </section>

      {/* 07: Credibility Strip & Founder Story */}
      <section className="border-b border-[#D9DEDA] bg-white">
        <div className="nv-container">
          <ExperienceStrip
            experienceYearsLabel={settings.experience_years_label}
            journeyStartYear={settings.journey_start_year}
          />
        </div>
      </section>

      <section className="border-b border-[#D9DEDA] bg-[#EAE8E2]/45 py-16 lg:py-24">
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
                  <span>View founder profile</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 08: Consultation Process */}
      <section className="border-b border-[#D9DEDA] bg-white py-14 lg:py-22">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <div>
              <p className="nv-eyebrow">Consultation Journey</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">How a consultation works</h2>
            </div>
            <Link href="/book-consultation" className="group nv-link">
              <span>Book a Consultation</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ConsultationProcess />
        </div>
      </section>

      {/* 09: Architectural Gallery — "Spaces & Inspiration" */}
      <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-16 lg:py-24">
        <div className="nv-container">
          <Reveal
            distance="sm"
            className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12"
          >
            <div>
              <p className="nv-eyebrow">Material &amp; Light</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">Spaces &amp; Inspiration</h2>
              <p className="nv-prose mt-2">
                Architectural materiality, daylight proportion, and studio instruments.
              </p>
            </div>
          </Reveal>

          <VisualGallery />
        </div>
      </section>

      {/* 10: Designer Product Catalogue */}
      {settings.show_products_on_home && (
        <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-22">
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
                      className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>

              <StaggerGroup
                staggerMs={65}
                className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] lg:col-span-7"
              >
                {displayedProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group flex flex-col justify-between gap-5 py-5 transition-colors hover:bg-[#F8F7F4] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] sm:flex-row sm:items-center sm:px-4"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2] sm:w-32">
                        <Image
                          src={product.image_url}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                          sizes="(max-width: 640px) 92vw, 140px"
                        />
                      </div>
                      <div>
                        <p className="text-[11.5px] font-medium tracking-wider text-[#626A65] uppercase">
                          {product.category_name || "Remedy Product"}
                        </p>
                        <h3 className="mt-1 text-[18px] font-semibold text-[#202422] group-hover:text-[#125D60]">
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

      {/* 11: Learning & Mentorship (Distinct Editorial Split) */}
      {settings.show_courses_on_home && (
        <section className="border-b border-[#D9DEDA] bg-[#EAE8E2]/45 py-16 lg:py-24">
          <div className="nv-container">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <Link
                  href="/courses"
                  className="group block overflow-hidden border border-[#D9DEDA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
                >
                  <ImageReveal className="relative aspect-[16/10] w-full bg-[#EAE8E2]">
                    <Image
                      src={courses[0]?.image_url || "/images/course-vastu-study.jpg"}
                      alt="Architectural study table with wooden scale model and Vastu reference texts"
                      fill
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      sizes="(max-width: 1024px) 100vw, 56vw"
                    />
                  </ImageReveal>
                </Link>
              </div>

              <Reveal delayMs={60} className="lg:col-span-5">
                <p className="nv-eyebrow">Learning &amp; Mentorship</p>
                <h2 className="nv-h2 mt-2 text-[#202422]">
                  Knowledge worth sharing.
                </h2>
                <p className="nv-prose mt-4">
                  Alongside consultancy, {settings.founder_name} mentors aspiring
                  practitioners in Vedic Vastu, Parashari Astrology, Bhrigu Nandi Nadi,
                  and Nakshatra Nadi frameworks.
                </p>

                {courses.length > 0 && (
                  <ul className="mt-6 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA]">
                    {courses.map((course) => (
                      <li key={course.id}>
                        <Link
                          href={`/courses/${course.slug}`}
                          className="group flex items-center justify-between gap-4 py-3.5 text-[15px] font-medium text-[#202422] transition-colors hover:text-[#125D60]"
                        >
                          <span>{course.title}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-[#626A65] transition-transform duration-180 group-hover:translate-x-[4px] group-hover:text-[#125D60]"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-7">
                  <Link href="/courses" className="group nv-link">
                    <span>Explore Learning</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* Optional Verified Case Studies (hidden unless approved records exist) */}
      {hasApprovedCaseStudies && (
        <section className="border-b border-[#D9DEDA] bg-white py-14 lg:py-20">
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

      {/* Optional Verified Testimonials (hidden unless approved records exist) */}
      {hasApprovedTestimonials && (
        <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-14 lg:py-20">
          <div className="nv-container">
            <p className="nv-eyebrow mb-4">Client Experiences</p>
            <EditorialTestimonials testimonials={testimonials} />
          </div>
        </section>
      )}

      {/* 12: Insights — Asymmetric Editorial Magazine (1 Featured + 2 Supporting) */}
      {articles.length > 0 && (
        <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
          <div className="nv-container">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12">
              <div>
                <p className="nv-eyebrow">Journal &amp; Reading</p>
                <h2 className="nv-h2 mt-2 text-[#202422]">Insights</h2>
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
              {/* Featured Lead Article */}
              {leadArticle && (
                <article className="lg:col-span-7">
                  <Link
                    href={`/insights/${leadArticle.slug}`}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2]">
                      <Image
                        src={leadArticle.cover_image_url}
                        alt={leadArticle.title}
                        fill
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                        sizes="(max-width: 1024px) 100vw, 56vw"
                      />
                    </div>
                    <div className="mt-5 border-t border-[#D9DEDA] pt-4">
                      <p className="text-[12px] font-medium tracking-wider text-[#125D60] uppercase">
                        {leadArticle.category_name || "Insights"} ·{" "}
                        {leadArticle.reading_time_minutes} min read
                      </p>
                      <h3 className="nv-h2 mt-2 text-[#202422] transition-colors group-hover:text-[#125D60]">
                        {leadArticle.title}
                      </h3>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#125D60]">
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

              {/* Two Supporting Articles */}
              {supportingArticles.length > 0 && (
                <div className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] lg:col-span-5">
                  {supportingArticles.map((article) => (
                    <article key={article.id}>
                      <Link
                        href={`/insights/${article.slug}`}
                        className="group flex flex-col gap-4 py-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60] sm:flex-row sm:items-center lg:flex-col lg:items-start"
                      >
                        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2] sm:w-44 lg:w-full">
                          <Image
                            src={article.cover_image_url}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                            sizes="(max-width: 640px) 92vw, 38vw"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[12px] font-medium tracking-wider text-[#125D60] uppercase">
                            {article.category_name || "Insights"} ·{" "}
                            {article.reading_time_minutes} min read
                          </p>
                          <h3 className="nv-h4 mt-1.5 text-[#202422] transition-colors group-hover:text-[#125D60]">
                            {article.title}
                          </h3>
                          <span className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#125D60]">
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

      {/* 13: Interactive Deep-Teal Consultation Experience */}
      <HomeConsultationSection services={services.map((s) => s.title)} />
    </>
  );
}
