import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AboutCurriculumExplorer } from "@/components/about/AboutCurriculumExplorer";
import { AboutJourneyTimeline } from "@/components/about/AboutJourneyTimeline";
import { AboutPhotoGallery } from "@/components/about/AboutPhotoGallery";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ParallaxMedia } from "@/components/motion/ParallaxMedia";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { LinkButton } from "@/components/ui/Button";
import { getWebsiteSettings } from "@/data/static-site";

export const metadata: Metadata = {
  title: "About Natural Vastu | Ajay Gaurh (MCA) · Kanpur",
  description:
    "Discover Natural Vastu: founder-led Vastu Shastra and Astrology consultancy by Ajay Gaurh (MCA) in Kanpur, practising since 2005 with over 8 years of teaching experience.",
  alternates: { canonical: "/about" },
};

const founderSpecializations = [
  "Parashari Astrology",
  "Bhrigu Nandi Nadi (BNN)",
  "Nakshatra Nadi",
  "Vedic Vastu",
  "Advanced Vastu",
  "Energy Vastu",
  "Aroma Vastu",
  "Industrial Vastu",
];

const teachingMethods = [
  {
    num: "01",
    label: "Vedic Concept",
    note: "Classical Vastu Purusha Mandala, 5 elements, 16 zones, and directional attributes.",
  },
  {
    num: "02",
    label: "Modern Concept",
    note: "How contemporary residences, apartments, offices, and factories function in daily life.",
  },
  {
    num: "03",
    label: "Analytical Observation",
    note: "Systematic map reading, compass verification, natural daylight, and environmental forces.",
  },
  {
    num: "04",
    label: "Case Study Discussion",
    note: "Real horoscope and layout examples reviewed step by step to build sound judgment.",
  },
  {
    num: "05",
    label: "Practical Site Analysis",
    note: "Hands-on property assessment and non-demolition remedies suited to built structures.",
  },
];

const coveredContexts = [
  "Land & Plots",
  "Objects & Activities",
  "Residential Spaces",
  "Commercial Spaces",
  "Industrial Facilities",
];

export default function AboutPage() {
  const settings = getWebsiteSettings();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.founder_name,
    jobTitle: settings.founder_profession,
    description: `${settings.founder_qualification}. Astrologer and Vastu Expert practising since ${settings.journey_start_year} with over 8 years of offline and online teaching experience.`,
    worksFor: {
      "@type": "Organization",
      name: settings.company_name,
    },
    knowsAbout: founderSpecializations,
  };

  return (
    <>
      <JsonLd data={personSchema} />

      {/* Section 01 — Editorial About Hero */}
      <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] pt-8 pb-14 lg:pt-12 lg:pb-22">
        <div className="nv-container">
          <Breadcrumbs items={[{ label: "About Us" }]} />

          <div className="mt-4 grid grid-cols-1 items-end gap-8 border-b border-[#D9DEDA] pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-12">
            <div className="lg:col-span-8">
              <p className="nv-eyebrow nv-hero-step-1">
                {settings.company_name} · {settings.city} · Since {settings.journey_start_year}
              </p>
              <h1 className="nv-h1 nv-hero-step-2 mt-3 text-[#202422]">
                Rooted in classical study. Built for real spaces.
              </h1>
            </div>

            <div className="nv-hero-step-3 lg:col-span-4">
              <p className="nv-prose">
                A founder-led Vastu Shastra and Vedic Astrology practice guided by{" "}
                {settings.founder_name} (MCA), serving homes, workplaces, industrial
                premises, and students across India.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <LinkButton href="/book-consultation" variant="primary" arrow="up-right">
                  Book a Consultation
                </LinkButton>
                <LinkButton href="/about/ajay-gaurh" variant="secondary">
                  Founder Profile
                </LinkButton>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 items-end gap-6 lg:mt-10 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#DDDCD4] bg-[#E9E2D5]">
                <Image
                  src="/images/course-vastu-study.jpg"
                  alt="Natural Vastu study table with architectural scale model, brass directional compass, and Vastu reference texts"
                  fill
                  priority
                  fetchPriority="high"
                  className="nv-hero-reveal object-cover"
                  sizes="(max-width: 1024px) 100vw, 72vw"
                />
              </div>
            </div>

            <div className="border-t border-[#D9DEDA] pt-4 text-[13.5px] leading-relaxed text-[#626A65] lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <p className="text-[11.5px] font-semibold tracking-wider text-[#125D60] uppercase">
                Practice At A Glance
              </p>
              <dl className="mt-4 space-y-3">
                <div className="border-b border-[#D9DEDA] pb-2.5">
                  <dt className="text-[12px] text-[#626A65]">Founder</dt>
                  <dd className="font-medium text-[#202422]">
                    {settings.founder_name} (MCA)
                  </dd>
                </div>
                <div className="border-b border-[#D9DEDA] pb-2.5">
                  <dt className="text-[12px] text-[#626A65]">Journey</dt>
                  <dd className="font-medium text-[#202422] tabular-nums">
                    Practising since {settings.journey_start_year}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#626A65]">Mentorship</dt>
                  <dd className="font-medium text-[#202422]">
                    8+ years offline &amp; online teaching
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02 — Our Story */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <p className="nv-eyebrow">02 · Our Story</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">
                Connecting classical orientation with how people actually live.
              </h2>

              <div className="nv-prose mt-6 space-y-4">
                <p>
                  {settings.company_name} grew out of {settings.founder_name}&apos;s
                  long-standing study of traditional Astrology and Vastu Shastra,
                  begun in {settings.journey_start_year}. Trained with an MCA degree
                  and a background in Computer Engineering, he brings structured
                  analytical discipline to every property evaluation.
                </p>
                <p>
                  Rather than treating Vastu as rigid superstition or recommending
                  needless demolition, the practice studies how directional alignment,
                  daylight, land characteristics, and human activity interact within
                  each building.
                </p>
                <p>
                  From pre-construction plot assessments and family apartments to
                  commercial offices and industrial plants, guidance is tailored to
                  practical realities alongside structured training for aspiring
                  practitioners.
                </p>
              </div>

              <div className="mt-8 border-t border-[#D9DEDA] pt-5">
                <Link href="/services" className="group nv-link">
                  <span>Explore consultancy services</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-12 items-start gap-4 sm:gap-6 lg:col-span-7">
              <div className="col-span-7">
                <ImageReveal
                  delayMs={40}
                  className="relative aspect-[4/3] w-full border border-[#DDDCD4] bg-[#E9E2D5]"
                >
                  <Image
                    src="/images/service-vastu-visit.jpg"
                    alt="Architectural floor plan diagram with brushed brass directional compass and scale ruler"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 58vw, 34vw"
                  />
                </ImageReveal>
                <p className="mt-2.5 text-[12.5px] text-[#646B65]">
                  True directional mapping on floor plans before recommending adjustments.
                </p>
              </div>

              <div className="col-span-5 pt-8 sm:pt-14">
                <ParallaxMedia maxShiftPx={20}>
                  <ImageReveal
                    delayMs={120}
                    className="relative aspect-square w-full border border-[#DDDCD4] bg-[#E9E2D5]"
                  >
                    <Image
                      src="/images/service-products.jpg"
                      alt="Classic brushed brass directional compass instrument"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 40vw, 22vw"
                    />
                  </ImageReveal>
                </ParallaxMedia>
                <p className="mt-2.5 text-[12.5px] text-[#646B65]">
                  Traditional directional measurement instruments and geometric calibration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 — Meet the Founder (Genuine Client Portrait) */}
      <section className="border-b border-[#D9DEDA] bg-[#EAE8E2]/45 py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <ImageReveal variant="portrait">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2]">
                  <Image
                    src="/images/founder-ajay-gaurh.jpg"
                    alt="Ajay Gaurh, Founder, Astrologer and Vastu Consultant at Natural Vastu"
                    fill
                    className="object-cover object-[50%_15%]"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </ImageReveal>
              <div className="mt-3 flex items-center justify-between border-t border-[#D9DEDA] pt-2.5 text-[12.5px] text-[#626A65]">
                <span>{settings.founder_name} (M.C.A.)</span>
                <span>{settings.city}, Uttar Pradesh</span>
              </div>
            </div>

            <Reveal delayMs={60} className="lg:col-span-7">
              <p className="nv-eyebrow">03 · Meet The Founder</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">{settings.founder_name}</h2>
              <p className="mt-2 text-[15px] font-medium text-[#125D60]">
                {settings.founder_qualification} · Astrologer &amp; Vastu Expert
              </p>

              <blockquote className="mt-6 border-l-2 border-[#125D60] pl-5 text-[17px] leading-[1.65] font-medium text-[#202422] sm:text-[18.5px]">
                &ldquo;Since 2005, I have embarked on a journey into the world of
                Astrology and Vastu. Over the years, I have explored various branches of
                Astrology and Vastu, specializing in Parashari, Nadi (BNN), Nakshatra
                Nadi, Vedic Vastu, Advanced Vastu, Energy Vastu, Aroma Vastu, Industrial
                Vastu, and many more.&rdquo;
              </blockquote>

              <p className="nv-prose mt-5">
                Alongside active residential, commercial, and industrial consultancy
                at {settings.company_name}, he brings over 8 years of teaching
                experience across both offline and online classes, mentoring learners
                from foundational principles through applied case studies.
              </p>

              <div className="mt-7 border-t border-[#D9DEDA] pt-6">
                <p className="text-[12px] font-medium tracking-wider text-[#626A65] uppercase">
                  Documented Areas of Specialization
                </p>
                <div className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                  {founderSpecializations.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-baseline gap-3 border-b border-[#D9DEDA] py-2 text-[14.5px] font-medium text-[#202422]"
                    >
                      <span className="text-[12px] font-semibold text-[#125D60] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <LinkButton href="/about/ajay-gaurh" variant="primary" arrow="up-right">
                  Complete Founder Profile
                </LinkButton>
                <LinkButton href="/book-consultation" variant="secondary">
                  Consult with {settings.founder_name}
                </LinkButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 04 — Professional Journey (Authentic Milestones) */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <Reveal
            distance="sm"
            className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12"
          >
            <div>
              <p className="nv-eyebrow">04 · Professional Journey</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">
                Two decades of study, consultation, and teaching.
              </h2>
            </div>
            <p className="max-w-sm text-[14px] text-[#626A65]">
              Milestones drawn directly from verified consultancy records and
              curriculum documentation.
            </p>
          </Reveal>

          <AboutJourneyTimeline />
        </div>
      </section>

      {/* Section 05 — Philosophy and Approach (Deep Teal Contrast Band) */}
      <section className="border-b border-white/18 bg-[#173C3B] py-16 text-white lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-medium tracking-[0.1em] text-[#A9D5D6] uppercase">
                05 · Philosophy &amp; Approach
              </p>
              <h2 className="nv-h2 mt-2 text-white">
                Balanced spaces through observation and practical remedies.
              </h2>
              <p className="mt-4 max-w-[48ch] text-[15.5px] leading-relaxed text-[#D7E4E1]">
                Every consultation pairs traditional Vastu principles with practical
                understanding of modern architecture, room activity, and non-structural
                adjustments.
              </p>

              <div className="mt-8">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/20 bg-[#125D60]">
                  <Image
                    src="/images/service-dosh-nivaran.jpg"
                    alt="Natural honed travertine stone, warm timber joinery, and flush brushed brass inlay"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 38vw"
                  />
                </div>
                <p className="mt-2.5 text-[12.5px] text-[#B6C7C2]">
                  Non-demolition material integration: stone, timber, and brass strips.
                </p>
              </div>

              <div className="mt-8 border-t border-white/18 pt-6">
                <p className="text-[11.5px] font-semibold tracking-wider text-[#A9D5D6] uppercase">
                  Spatial Scope Covered
                </p>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#E9EFEF]">
                  {coveredContexts.join("  ·  ")}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border-t border-white/18">
                {teachingMethods.map((method) => (
                  <div
                    key={method.num}
                    className="grid grid-cols-1 gap-2 border-b border-white/18 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                  >
                    <div className="flex items-baseline gap-3 sm:col-span-5">
                      <span className="text-[12.5px] font-semibold text-[#A9D5D6] tabular-nums">
                        {method.num}
                      </span>
                      <h3 className="text-[18px] font-semibold text-white">
                        {method.label}
                      </h3>
                    </div>
                    <p className="text-[14.5px] leading-relaxed text-[#D7E4E1] sm:col-span-7">
                      {method.note}
                    </p>
                  </div>
                ))}
              </div>

              {/* Vision & Mission */}
              <div className="mt-8 grid grid-cols-1 divide-y divide-white/18 border border-white/18 bg-[#125D60]/35 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="p-6">
                  <p className="text-[11.5px] font-semibold tracking-wider text-[#A9D5D6] uppercase">
                    Vision
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#E9EFEF]">
                    To make practical and effective Vastu solutions accessible to
                    everyone and help create balanced, comfortable, harmonious spaces.
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-[11.5px] font-semibold tracking-wider text-[#A9D5D6] uppercase">
                    Mission
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#E9EFEF]">
                    To provide professional Vastu consultancy, thoughtful non-structural
                    remedies, and curated products through personalized guidance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06 — Teaching and Mentorship */}
      <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <p className="nv-eyebrow">06 · Teaching &amp; Mentorship</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">
                Structured Vastu &amp; Astrology education.
              </h2>
              <p className="nv-prose mt-4">
                With over 8 years of teaching experience in offline and online classes,{" "}
                {settings.founder_name} conducts progressive Vastu Shastra training
                programs alongside specialized courses in AstroVastu, Vedic Astrology,
                Medical Astrology, and Parashari Dasha Siddhant.
              </p>
              <p className="mt-3 text-[14px] text-[#626A65]">
                Instruction combines classical texts, real horoscope and site examples,
                dedicated doubt clearing, and practical site analysis.
              </p>
              <div className="mt-6 flex flex-wrap gap-5">
                <Link href="/courses" className="group nv-link">
                  <span>View learning programs</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                    aria-hidden="true"
                  />
                </Link>
                <Link href="/contact" className="group nv-link">
                  <span>Request syllabus enquiry</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[4px]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <ImageReveal className="relative aspect-[16/10] w-full border border-[#D9DEDA] bg-[#EAE8E2]">
                <Image
                  src="/images/course-vastu-study.jpg"
                  alt="Architectural wooden study table with basswood courtyard model, brass compass, and reference volumes"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
              </ImageReveal>
              <p className="mt-2.5 text-[12.5px] text-[#626A65]">
                Curriculum study combining spatial models, directional tools, and case review.
              </p>
            </div>
          </div>

          <div className="mt-12">
            <AboutCurriculumExplorer />
          </div>
        </div>
      </section>

      {/* Section 07 — Professional Photo Gallery */}
      <section className="border-b border-[#D9DEDA] bg-white py-16 lg:py-24">
        <div className="nv-container">
          <Reveal
            distance="sm"
            className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end lg:mb-12"
          >
            <div>
              <p className="nv-eyebrow">07 · Materiality &amp; Practice</p>
              <h2 className="nv-h2 mt-2 text-[#202422]">
                Spaces, materials &amp; field precision.
              </h2>
            </div>
            <p className="max-w-md text-[14px] text-[#626A65]">
              Architectural interiors, non-structural detailing, tonal calibration, and
              directional instruments supporting our consultation work.
            </p>
          </Reveal>

          <AboutPhotoGallery />
        </div>
      </section>

      {/* Section 08 — Consultation CTA */}
      <ConsultationCtaBanner
        heading={`Discuss your space directly with ${settings.founder_name}.`}
      />
    </>
  );
}
