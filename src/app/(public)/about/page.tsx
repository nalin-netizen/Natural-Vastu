import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { FounderVisual } from "@/components/shared/FounderVisual";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings, listServices } from "@/data/static-site";

export const metadata: Metadata = {
  title: "About Natural Vastu | Practical Vastu Consultancy in Kanpur",
  description:
    "Learn about Natural Vastu, our vision, mission, and personalized Vastu consultancy led by Ajay Gaurh in Kanpur.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const settings = getWebsiteSettings();
  const services = listServices();

  return (
    <>
      <InternalHero
        eyebrow="About Natural Vastu"
        title="A thoughtful approach to every space."
        description="Natural Vastu is a founder-led Vastu and Astrology consultancy offering practical, property-specific guidance for residential, commercial, and industrial spaces."
        breadcrumbs={[{ label: "About Us" }]}
        imageUrl="/images/about-interior.jpg"
        imageAlt="Sunlit contemporary residential living room with natural timber and courtyard plants"
      />

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="nv-h2 text-[#202422]">Our consultancy philosophy</h2>
            </div>
            <div className="nv-prose space-y-4 lg:col-span-7">
              <p>
                Every building has its own layout, directional alignment, natural
                daylight conditions, and functional requirements. At{" "}
                {settings.company_name}, we approach Vastu consultation with practical
                understanding, connecting traditional Vastu principles with how a home
                or workplace is actually used.
              </p>
              <p>
                Rather than relying on fear-based claims or recommending unnecessary
                structural changes, we examine floor plans, directions, room functions,
                and individual needs to offer suitable, non-demolition remedies where
                appropriate.
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 divide-y divide-white/18 border border-white/18 bg-[#173C3B] text-white md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-8 lg:p-10">
              <p className="text-[12px] font-medium tracking-[0.1em] text-[#A9D5D6] uppercase">
                Our vision
              </p>
              <h3 className="nv-h2 mt-2 text-white">
                Accessible, balanced and harmonious spaces
              </h3>
              <p className="mt-3 max-w-[46ch] text-[15.5px] leading-relaxed text-[#D7E4E1]">
                To make practical and effective Vastu solutions accessible to everyone
                and help people create balanced, comfortable and harmonious spaces.
              </p>
            </div>

            <div className="p-8 lg:p-10">
              <p className="text-[12px] font-medium tracking-[0.1em] text-[#A9D5D6] uppercase">
                Our mission
              </p>
              <h3 className="nv-h2 mt-2 text-white">
                Personalized guidance and quality remedies
              </h3>
              <p className="mt-3 max-w-[46ch] text-[15.5px] leading-relaxed text-[#D7E4E1]">
                To provide professional Vastu consultancy, innovative remedies and
                quality Vastu products through personalized guidance and
                customer-focused services.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#D9DEDA] bg-[#F8F7F4] py-16 lg:py-22">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="nv-h2 text-[#202422]">Areas of consultancy</h2>
              <p className="nv-prose mt-3">
                Structured Vastu assessment and remedy services tailored to each
                property.
              </p>
              <div className="relative mt-8 aspect-[4/3] w-full overflow-hidden bg-[#EDEEE9]">
                <Image
                  src="/images/about-detail.jpg"
                  alt="Warm architectural timber joinery and calm natural stone surfaces"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 92vw, 38vw"
                />
              </div>
              <div className="mt-6">
                <Link href="/services" className="group nv-link">
                  <span>Explore all services</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] bg-white lg:col-span-7">
              {services.map((svc, idx) => (
                <Link
                  key={svc.id}
                  href={`/services/${svc.slug}`}
                  className="group flex items-baseline justify-between gap-6 px-5 py-5 transition-colors hover:bg-[#F8F7F4]/70 sm:px-7"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-semibold text-[19px] text-[#125D60] tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-[18px] font-medium text-[#202422] group-hover:text-[#125D60]">
                        {svc.title}
                      </h3>
                      <p className="mt-1 text-[14px] text-[#626A65]">
                        {svc.short_description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#626A65] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#125D60]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <FounderVisual
                founderName={settings.founder_name}
                qualification={settings.founder_qualification}
                profession={settings.founder_profession}
                journeyStartYear={settings.journey_start_year}
                experienceYearsLabel={settings.experience_years_label}
                photoUrl={settings.founder_photo_url}
                photoApproved={settings.founder_photo_approved}
              />
            </div>
            <div className="lg:col-span-7">
              <h2 className="nv-h2 text-[#202422]">{settings.founder_name}</h2>
              <p className="mt-2 text-[15px] font-medium text-[#125D60]">
                {settings.founder_qualification} · {settings.founder_profession}
              </p>
              <p className="nv-prose mt-4">
                With over 18 years of dedicated study, research, and practical
                experience since {settings.journey_start_year}, {settings.founder_name}{" "}
                leads {settings.company_name} with an emphasis on traditional
                knowledge, clarity, and practical guidance.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/about/ajay-gaurh" className="nv-btn-primary">
                  View founder profile
                </Link>
                <Link href="/book-consultation" className="nv-btn-secondary">
                  Book a consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
