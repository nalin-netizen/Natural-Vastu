import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { FounderVisual } from "@/components/shared/FounderVisual";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings, listCourses } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ajay Gaurh | Astrologer & Vastu Consultant in Kanpur",
  description:
    "Profile of Ajay Gaurh (MCA, Computer Engineer), Astrologer and Vastu Consultant with over 18 years of study, research, and practical experience since 2005.",
  alternates: { canonical: "/about/ajay-gaurh" },
};

const expertiseAreas = [
  "Parashari Astrology",
  "Bhrigu Nandi Nadi",
  "Nakshatra Nadi",
  "Vedic Vastu",
  "Advanced Vastu",
  "Energy Vastu",
  "Aroma Vastu",
  "Industrial Vastu",
];

export default async function FounderProfilePage() {
  const [settings, courses] = await Promise.all([
    getWebsiteSettings(),
    listCourses(false),
  ]);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.founder_name,
    jobTitle: settings.founder_profession,
    description: `${settings.founder_qualification}. Astrologer and Vastu Consultant studying and practising since ${settings.journey_start_year}.`,
    worksFor: {
      "@type": "Organization",
      name: settings.company_name,
    },
    knowsAbout: expertiseAreas,
  };

  return (
    <>
      <JsonLd data={personSchema} />
      <InternalHero
        eyebrow="Founder profile"
        title={settings.founder_name}
        description={`${settings.founder_qualification} · ${settings.founder_profession} with over 18 years of dedicated study, research, and practical experience since ${settings.journey_start_year}.`}
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: settings.founder_name },
        ]}
      />

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <FounderVisual settings={settings} />
            </div>

            <div className="space-y-8 lg:col-span-7">
              <div className="nv-prose space-y-4">
                <p>
                  {settings.founder_name} holds an MCA degree and a background as a
                  Computer Engineer, bringing structured analytical clarity to the
                  study and practical application of traditional Vedic Astrology and
                  Vastu Shastra.
                </p>
                <p>
                  His journey into Astrology and Vastu began in{" "}
                  {settings.journey_start_year}. Over more than 18 years of continuous
                  study, research, and consultation experience, he has advised clients
                  across residential homes, offices, retail spaces, industrial units,
                  and land assessments.
                </p>
                <p>
                  Alongside active consultancy at {settings.company_name}, he teaches
                  and mentors students and aspiring practitioners in classical
                  astrological systems and traditional Vastu methodology.
                </p>
              </div>

              <div className="border-t border-[#DDE2DF] pt-7">
                <h2 className="nv-h3 text-[#202422]">Areas of expertise</h2>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {expertiseAreas.map((area) => (
                    <div
                      key={area}
                      className="rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0] px-4 py-3 text-[15px] font-medium text-[#202422]"
                    >
                      {area}
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#DDE2DF] pt-7">
                <h2 className="nv-h3 text-[#202422]">Teaching and mentoring</h2>
                <p className="nv-prose mt-3">
                  {courses.length > 0
                    ? `Explore structured learning programs and mentorship guided by ${settings.founder_name}.`
                    : `Contact our consultancy to enquire about upcoming teaching and mentorship sessions with ${settings.founder_name}.`}
                </p>
                <div className="mt-6 flex flex-wrap gap-3.5">
                  <Link
                    href="/courses"
                    className="inline-flex items-center justify-center rounded-[4px] border border-[#202422] px-6 py-3 text-[14px] font-medium text-[#202422] hover:bg-[#202422] hover:text-white"
                  >
                    Explore learning
                  </Link>
                  <Link
                    href="/book-consultation"
                    className="inline-flex items-center justify-center rounded-[4px] bg-[#125D60] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#123B3C]"
                  >
                    Book a consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-white/15">
        <ConsultationCtaBanner />
      </div>
    </>
  );
}
