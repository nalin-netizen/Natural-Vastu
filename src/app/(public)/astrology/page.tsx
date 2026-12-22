import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ConsultationProcess } from "@/components/home/ConsultationProcess";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { getWebsiteSettings } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Astrology Consultancy | Parashari, Bhrigu Nandi Nadi & Astro-Vastu",
  description:
    "Personalized Vedic Astrology consultations by Ajay Gaurh (MCA) covering Parashari Astrology, Bhrigu Nandi Nadi (BNN), Nakshatra Nadi, and Astro-Vastu correlation.",
  alternates: { canonical: "/astrology" },
};

const astrologyBranches = [
  {
    num: "01",
    title: "Parashari Astrology",
    detail:
      "Classical birth-chart reading examining planetary placements, houses, Dasha periods, and transit context.",
  },
  {
    num: "02",
    title: "Bhrigu Nandi Nadi (BNN)",
    detail:
      "Traditional Nadi methodology focusing on planetary combinations and directional significance.",
  },
  {
    num: "03",
    title: "Nakshatra Nadi",
    detail:
      "Subtle constellation-level chart interpretation used alongside classical Vedic frameworks.",
  },
  {
    num: "04",
    title: "Astro-Vastu Correlation",
    detail:
      "Integrates personal horoscope understanding with residential or workplace directional layout.",
  },
];

const requiredDetails = [
  "Full Date of Birth",
  "Accurate Time of Birth",
  "Place of Birth (City & State)",
  "Primary questions or life/work focus",
  "Optional floor plan if requesting combined Astro-Vastu guidance",
];

export default function AstrologyPage() {
  const settings = getWebsiteSettings();

  return (
    <>
      {/* Editorial Hero with Traditional North-Indian Chart Geometric Diagram */}
      <section className="border-b border-[#DDDCD4] bg-[#F8F6F0] pt-8 pb-14 lg:pt-12 lg:pb-20">
        <div className="nv-container">
          <Breadcrumbs
            items={[
              { label: "Vastu Services", href: "/services" },
              { label: "Astrology Consultancy" },
            ]}
          />

          <div className="mt-4 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="nv-eyebrow">Vedic Astrology &amp; Astro-Vastu</p>
              <h1 className="nv-h1 mt-3 text-[#202622]">
                Thoughtful chart guidance rooted in classical tradition.
              </h1>
              <p className="nv-prose mt-4">
                Led by {settings.founder_name} ({settings.founder_qualification}),
                practising since {settings.journey_start_year} across Parashari, Bhrigu
                Nandi Nadi, and Nakshatra Nadi frameworks.
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  href={`/book-consultation?service=${encodeURIComponent("Astrology Consultancy")}`}
                  className="nv-btn-primary"
                >
                  <span>Book Astrology Consultation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/about/ajay-gaurh" className="nv-btn-secondary">
                  <span>About {settings.founder_name}</span>
                </Link>
              </div>
            </div>

            {/* Clean Geometric Kundali Diagram */}
            <div className="lg:col-span-5">
              <div className="border border-[#DDDCD4] bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-[#DDDCD4] pb-3 text-[12px] font-semibold tracking-wider text-[#646B65] uppercase">
                  <span className="text-[#125D60]">Traditional Chart Geometry</span>
                  <span>12 Houses</span>
                </div>

                <svg
                  viewBox="0 0 260 260"
                  className="mx-auto my-6 h-auto w-full max-w-[240px]"
                  role="img"
                  aria-label="Traditional North Indian Vedic chart diamond grid"
                >
                  <rect
                    x="14"
                    y="14"
                    width="232"
                    height="232"
                    fill="#F8F6F0"
                    stroke="#125D60"
                    strokeWidth="1.4"
                  />
                  <line x1="14" y1="14" x2="246" y2="246" stroke="#DDDCD4" strokeWidth="1.2" />
                  <line x1="246" y1="14" x2="14" y2="246" stroke="#DDDCD4" strokeWidth="1.2" />
                  <polygon
                    points="130,14 246,130 130,246 14,130"
                    fill="none"
                    stroke="#A68A55"
                    strokeWidth="1.4"
                  />
                  <text x="130" y="76" textAnchor="middle" fill="#125D60" fontSize="11" fontWeight="600">
                    I
                  </text>
                  <text x="184" y="134" textAnchor="middle" fill="#646B65" fontSize="10" fontWeight="500">
                    X
                  </text>
                  <text x="130" y="192" textAnchor="middle" fill="#646B65" fontSize="10" fontWeight="500">
                    VII
                  </text>
                  <text x="76" y="134" textAnchor="middle" fill="#646B65" fontSize="10" fontWeight="500">
                    IV
                  </text>
                </svg>

                <p className="text-center text-[12.5px] text-[#646B65]">
                  Every consultation is reviewed personally by {settings.founder_name}. No
                  automated computer-generated predictions are published.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Frameworks */}
      <section className="border-b border-[#DDDCD4] bg-white py-16 lg:py-22">
        <div className="nv-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="nv-eyebrow">Frameworks Practised</p>
              <h2 className="nv-h2 mt-2 text-[#202622]">
                Personalized chart study and Astro-Vastu alignment.
              </h2>
              <p className="nv-prose mt-4">
                Consultations focus on structured understanding of planetary timings,
                occupational or personal questions, and how traditional Astro-Vastu
                principles relate to your space.
              </p>

              <div className="mt-8 border border-[#DDDCD4] bg-[#F8F6F0] p-6">
                <p className="nv-eyebrow">Information Required</p>
                <ul className="mt-4 space-y-2.5 text-[14.5px] text-[#202622]">
                  {requiredDetails.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#125D60]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4] lg:col-span-7">
              {astrologyBranches.map((branch) => (
                <div key={branch.num} className="py-6">
                  <span className="text-[12.5px] font-semibold text-[#125D60] tabular-nums">
                    {branch.num}
                  </span>
                  <h3 className="nv-h4 mt-1.5 text-[#202622]">{branch.title}</h3>
                  <p className="nv-prose mt-2">{branch.detail}</p>
                </div>
              ))}

              <div className="py-6">
                <p className="text-[14px] leading-relaxed text-[#646B65]">
                  <strong className="font-semibold text-[#202622]">Scope note:</strong>{" "}
                  Vedic Astrology and Vastu Shastra are traditional advisory disciplines.
                  Consultations do not claim guaranteed outcomes or substitute for
                  licensed medical, legal, psychological, or financial advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#DDDCD4] bg-[#F8F6F0] py-16">
        <div className="nv-container">
          <p className="nv-eyebrow">How It Works</p>
          <h2 className="nv-h3 mt-2 mb-8 text-[#202622]">
            Consultation workflow
          </h2>
          <ConsultationProcess />
          <div className="mt-8">
            <Link href="/courses" className="group nv-link">
              <span>Explore Astrology &amp; Nadi Learning Programs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ConsultationCtaBanner
        heading="Request a personal Astrology or Astro-Vastu review."
        primaryHref={`/book-consultation?service=${encodeURIComponent("Astrology Consultancy")}`}
      />
    </>
  );
}
