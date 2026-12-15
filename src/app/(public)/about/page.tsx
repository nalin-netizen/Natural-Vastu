import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { FounderVisual } from "@/components/shared/FounderVisual";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings, listServices } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Natural Vastu | Practical Vastu Consultancy in Kanpur",
  description:
    "Learn about Natural Vastu, our vision, mission, and personalized Vastu consultancy led by Ajay Gaurh in Kanpur.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [settings, services] = await Promise.all([
    getWebsiteSettings(),
    listServices(false),
  ]);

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
              <h2 className="nv-h2 text-[#1D211F]">Our consultancy philosophy</h2>
            </div>
            <div className="nv-prose space-y-4 lg:col-span-7">
              <p>
                Every building has its own layout, directional alignment, natural
                daylight conditions, and functional requirements. At{" "}
                {settings.company_name}, we approach Vastu consultation with practical
                understanding—connecting traditional Vastu principles with how a home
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

          <div className="mt-14 grid grid-cols-1 border-t border-l border-[#D9DEDA] md:grid-cols-2">
            <div className="border-r border-b border-[#D9DEDA] bg-[#F7F6F2] p-8">
              <p className="text-[12px] font-medium tracking-wider text-[#125D60] uppercase">
                Our vision
              </p>
              <h3 className="nv-h3 mt-2 text-[#1D211F]">
                Accessible, balanced and harmonious spaces
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#626A65]">
                To make practical and effective Vastu solutions accessible to everyone
                and help people create balanced, comfortable and harmonious spaces.
              </p>
            </div>

            <div className="border-r border-b border-[#D9DEDA] bg-[#F7F6F2] p-8">
              <p className="text-[12px] font-medium tracking-wider text-[#125D60] uppercase">
                Our mission
              </p>
              <h3 className="nv-h3 mt-2 text-[#1D211F]">
                Personalized guidance and quality remedies
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#626A65]">
                To provide professional Vastu consultancy, innovative remedies and
                quality Vastu products through personalized guidance and
                customer-focused services.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#D9DEDA] bg-[#F7F6F2] py-16 lg:py-22">
        <div className="nv-container">
          <div className="flex flex-col justify-between gap-4 pb-6 md:flex-row md:items-end">
            <div>
              <h2 className="nv-h2 text-[#1D211F]">Areas of consultancy</h2>
              <p className="nv-prose mt-2">
                Structured Vastu assessment and remedy services tailored to each
                property.
              </p>
            </div>
            <Link href="/services" className="nv-link shrink-0 text-[14.5px]">
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 border-t border-l border-[#D9DEDA] bg-white md:grid-cols-2 lg:grid-cols-3">
            {services.map((svc) => (
              <Link
                key={svc.id}
                href={`/services/${svc.slug}`}
                className="border-r border-b border-[#D9DEDA] p-6 transition-colors hover:bg-[#F7F6F2]/60"
              >
                <h3 className="nv-h4 text-[#1D211F]">{svc.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#626A65]">
                  {svc.short_description}
                </p>
              </Link>
            ))}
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
              <h2 className="nv-h2 text-[#1D211F]">{settings.founder_name}</h2>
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
