import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AboutCurriculumExplorer } from "@/components/about/AboutCurriculumExplorer";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings, listCourses, listFaqs } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Vastu & Astrology Learning | Courses by Ajay Gaurh",
  description:
    "Explore structured Vastu Professional Courses (Beginner, Advance, Professional) and Astrology mentorship programs guided by Ajay Gaurh (MCA) at Natural Vastu.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  const settings = getWebsiteSettings();
  const courses = listCourses();
  const faqs = listFaqs();

  return (
    <>
      <InternalHero
        eyebrow="Learning & Mentorship"
        title="Understand Vastu beyond the surface."
        description={`With over 8 years of offline and online teaching experience, ${settings.founder_name} (MCA) teaches structured Vastu Shastra, AstroVastu, Parashari Astrology, and Nadi frameworks.`}
        breadcrumbs={[{ label: "Learning" }]}
        imageUrl="/images/course-vastu-study.jpg"
        imageAlt="Vastu study desk with wooden scale model, brass compass, and traditional reference books"
      />

      {/* Verified 3-Tier Vastu Professional Curriculum from Client PDF */}
      <section className="border-b border-[#DDDCD4] bg-[#F8F6F0] py-16 lg:py-22">
        <div className="nv-container">
          <div className="mb-8 max-w-2xl">
            <p className="nv-eyebrow">Vastu Professional Courses</p>
            <h2 className="nv-h2 mt-2 text-[#202622]">
              Three-tier structured curriculum
            </h2>
            <p className="nv-prose mt-3">
              Progressive 4, 8, and 12-module programs combining Vedic concepts,
              modern layout application, real case studies, and practical site analysis.
            </p>
          </div>

          <AboutCurriculumExplorer />
        </div>
      </section>

      {/* Active Mentorship Programs */}
      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          <div className="mb-8">
            <p className="nv-eyebrow">Enquiry Programs</p>
            <h2 className="nv-h2 mt-2 text-[#202622]">
              Mentorship &amp; guided tracks
            </h2>
          </div>

          {courses.length === 0 ? (
            <div className="border border-[#DDDCD4] bg-[#F8F6F0] p-8 lg:p-10">
              <h3 className="nv-h3 text-[#202622]">
                Mentorship and learning enquiries
              </h3>
              <p className="nv-prose mt-3">
                {settings.founder_name} offers structured guidance across Vedic
                Vastu, Advanced Vastu, Parashari Astrology, Bhrigu Nandi Nadi, and
                Nakshatra Nadi. Contact our team to request syllabus details and
                upcoming mentorship availability.
              </p>
              <Link href="/contact" className="nv-btn-primary mt-6">
                Enquire about learning
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {courses.map((course) => (
                <article
                  key={course.id}
                  className="flex flex-col justify-between border border-[#DDDCD4] bg-white"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-[#E9E2D5]">
                      <Image
                        src={course.image_url}
                        alt={course.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 48vw"
                      />
                    </div>
                    <div className="p-6 md:p-7">
                      {course.mode_of_learning && (
                        <p className="nv-eyebrow text-[#125D60]">
                          {course.mode_of_learning}
                        </p>
                      )}
                      <h3 className="nv-h3 mt-2 text-[#202622]">{course.title}</h3>
                      <p className="mt-3 text-[15.5px] leading-relaxed text-[#646B65]">
                        {course.short_description}
                      </p>

                      <dl className="mt-5 space-y-2 border-t border-[#DDDCD4] pt-4 text-[14px]">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#646B65]">Instructor</dt>
                          <dd className="font-medium text-[#202622]">
                            {settings.founder_name} (MCA)
                          </dd>
                        </div>
                        {course.duration && (
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#646B65]">Duration</dt>
                            <dd className="font-medium text-[#202622]">
                              {course.duration}
                            </dd>
                          </div>
                        )}
                        {course.show_schedule && course.approved_schedule && (
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#646B65]">Schedule</dt>
                            <dd className="font-medium text-[#202622]">
                              {course.approved_schedule}
                            </dd>
                          </div>
                        )}
                        {course.show_fee && course.approved_fee && (
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#646B65]">Approved fee</dt>
                            <dd className="font-medium text-[#125D60]">
                              {course.approved_fee}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  </div>

                  <div className="border-t border-[#DDDCD4] bg-[#F8F6F0] px-6 py-4 md:px-7">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="nv-btn-primary"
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

      {faqs.length > 0 && (
        <section className="border-t border-[#DDDCD4] bg-[#F8F6F0] py-16">
          <div className="nv-container max-w-4xl">
            <h2 className="nv-h3 mb-6 text-[#202622]">Learning &amp; consultation FAQs</h2>
            <FaqAccordion faqs={faqs.slice(0, 4)} />
          </div>
        </section>
      )}

      <ConsultationCtaBanner />
    </>
  );
}
