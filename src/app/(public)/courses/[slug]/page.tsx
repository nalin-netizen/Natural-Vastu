import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseEnquiryForm } from "@/components/forms/CourseEnquiryForm";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import { getCourseBySlug, listCourses } from "@/data/static-site";

export function generateStaticParams() {
  return listCourses().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: `${course.title} | Natural Vastu Learning`,
    description: course.short_description,
    alternates: { canonical: `/courses/${course.slug}` },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    notFound();
  }

  return (
    <>
      <InternalHero
        eyebrow={course.mode_of_learning || "Learning Program"}
        title={course.title}
        description={course.short_description}
        breadcrumbs={[
          { label: "Learning", href: "/courses" },
          { label: course.title },
        ]}
        imageUrl={course.image_url}
        imageAlt={course.title}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <p className="nv-eyebrow text-[#125D60]">Curriculum overview</p>
                <h2 className="nv-h3 mt-3 text-[#202422]">Program focus</h2>
                <p className="mt-4 whitespace-pre-line text-[16.5px] leading-relaxed text-[#626A65]">
                  {course.curriculum_overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-[#D9DEDA] pt-8 sm:grid-cols-2">
                {course.mode_of_learning && (
                  <div className="rounded-[4px] border border-[#D9DEDA] bg-[#F8F7F4] p-5">
                    <p className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase">
                      Mode of learning
                    </p>
                    <p className="mt-1.5 text-[15.5px] font-semibold text-[#202422]">
                      {course.mode_of_learning}
                    </p>
                  </div>
                )}
                {course.duration && (
                  <div className="rounded-[4px] border border-[#D9DEDA] bg-[#F8F7F4] p-5">
                    <p className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase">
                      Duration
                    </p>
                    <p className="mt-1.5 text-[15.5px] font-semibold text-[#202422]">
                      {course.duration}
                    </p>
                  </div>
                )}
                {course.show_schedule && course.approved_schedule && (
                  <div className="rounded-[4px] border border-[#D9DEDA] bg-[#F8F7F4] p-5">
                    <p className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase">
                      Schedule
                    </p>
                    <p className="mt-1.5 text-[15.5px] font-semibold text-[#202422]">
                      {course.approved_schedule}
                    </p>
                  </div>
                )}
                {course.show_fee && course.approved_fee && (
                  <div className="rounded-[4px] border border-[#D9DEDA] bg-[#F8F7F4] p-5">
                    <p className="text-[12px] font-semibold tracking-wider text-[#125D60] uppercase">
                      Approved fee
                    </p>
                    <p className="mt-1.5 text-[15.5px] font-semibold text-[#202422]">
                      {course.approved_fee}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <CourseEnquiryForm courseId={course.id} courseTitle={course.title} />
            </div>
          </div>
        </div>
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
