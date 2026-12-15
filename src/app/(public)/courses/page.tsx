import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings, listCourses } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Vastu & Astrology Learning | Courses by Ajay Gaurh",
  description:
    "Explore structured Vastu Shastra and Vedic Astrology learning programs and mentorship guided by Ajay Gaurh at Natural Vastu.",
  alternates: { canonical: "/courses" },
};

export default async function CoursesPage() {
  const [settings, courses] = await Promise.all([
    getWebsiteSettings(),
    listCourses(false),
  ]);

  return (
    <>
      <InternalHero
        eyebrow="Learning and mentorship"
        title="Knowledge worth sharing"
        description={`Alongside consultancy, ${settings.founder_name} teaches and mentors aspiring practitioners in Vedic Vastu, Parashari Astrology, and Nadi frameworks.`}
        breadcrumbs={[{ label: "Learning" }]}
        imageUrl="/images/course-vastu-study.jpg"
        imageAlt="Architectural study table with wooden courtyard model, brass compass, and reference books"
      />

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          {courses.length === 0 ? (
            <div className="rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0] p-8 lg:p-10">
              <h2 className="nv-h3 text-[#202422]">
                Mentorship and learning enquiries
              </h2>
              <p className="nv-prose mt-3">
                {settings.founder_name} offers structured guidance across Vedic
                Vastu, Advanced Vastu, Parashari Astrology, Bhrigu Nandi Nadi, and
                Nakshatra Nadi. Contact our team to request syllabus details and
                upcoming mentorship availability.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center justify-center rounded-[4px] bg-[#125D60] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#123B3C]"
              >
                Enquire about learning
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {courses.map((course) => (
                <article
                  key={course.id}
                  className="flex flex-col justify-between overflow-hidden rounded-[4px] border border-[#DDE2DF] bg-white"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-[#F5F4F0]">
                      <Image
                        src={course.image_url}
                        alt={course.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 48vw"
                      />
                    </div>
                    <div className="p-7">
                      {course.mode_of_learning && (
                        <p className="text-[13px] font-medium text-[#125D60]">
                          {course.mode_of_learning}
                        </p>
                      )}
                      <h2 className="nv-h3 mt-1.5 text-[#202422]">{course.title}</h2>
                      <p className="mt-3 text-[15.5px] leading-relaxed text-[#606762]">
                        {course.short_description}
                      </p>

                      <dl className="mt-5 space-y-2 border-t border-[#DDE2DF] pt-4 text-[14px]">
                        {course.duration && (
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#606762]">Duration</dt>
                            <dd className="font-medium text-[#202422]">
                              {course.duration}
                            </dd>
                          </div>
                        )}
                        {course.show_schedule && course.approved_schedule && (
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#606762]">Schedule</dt>
                            <dd className="font-medium text-[#202422]">
                              {course.approved_schedule}
                            </dd>
                          </div>
                        )}
                        {course.show_fee && course.approved_fee && (
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#606762]">Approved fee</dt>
                            <dd className="font-medium text-[#125D60]">
                              {course.approved_fee}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  </div>

                  <div className="border-t border-[#DDE2DF] bg-[#F5F4F0] px-7 py-4">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex items-center justify-center rounded-[4px] bg-[#125D60] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#123B3C]"
                    >
                      View program &amp; enquire
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="border-b border-white/15">
        <ConsultationCtaBanner />
      </div>
    </>
  );
}
