import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { FounderVisual } from "@/components/shared/FounderVisual";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings, listCourses } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Ajay Gaurh | Astrologer & Vastu Consultant in Kanpur",
  description:
    "Profile of Ajay Gaurh (MCA, Computer Engineer), Astrologer and Vastu Consultant with over 18 years of study, research, and practical experience since 2005.",
  alternates: { canonical: "/about/ajay-gaurh" },
};

const expertiseAreas = [
  "Parashari Astrology",
  "Bhrigu Nandi Nadi (BNN)",
  "Nakshatra Nadi",
  "Vedic Vastu",
  "Advanced Vastu",
  "Energy Vastu",
  "Aroma Vastu",
  "Industrial Vastu",
];

export default function FounderProfilePage() {
  const settings = getWebsiteSettings();
  const courses = listCourses();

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
                  Alongside active consultancy at {settings.company_name}, he brings
                  over 8 years of teaching experience across both offline and online
                  classes, mentoring students and aspiring practitioners in classical
                  astrological frameworks and structured Vastu methodology.
                </p>
              </div>

              <div className="border-t border-[#D9DEDA] pt-7">
                <h2 className="nv-h3 text-[#202422]">Areas of expertise</h2>
                <div className="mt-5 grid grid-cols-1 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                  {expertiseAreas.map((area, idx) => (
                    <div
                      key={area}
                      className="flex items-baseline gap-4 border-b border-[#D9DEDA] px-4 py-3.5 text-[15px] font-medium text-[#202422]"
                    >
                      <span className="font-semibold text-[17px] text-[#125D60] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#D9DEDA] pt-7">
                <h2 className="nv-h3 text-[#202422]">Teaching and mentoring</h2>
                <p className="nv-prose mt-3">
                  {courses.length > 0
                    ? `Explore structured learning programs and mentorship guided by ${settings.founder_name}.`
                    : `Contact our consultancy to enquire about upcoming teaching and mentorship sessions with ${settings.founder_name}.`}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/courses" className="nv-btn-secondary">
                    Explore learning
                  </Link>
                  <Link href="/book-consultation" className="nv-btn-primary">
                    Book a consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
