import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseEnquiryForm } from "@/components/forms/CourseEnquiryForm";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Layout";
import { COURSE_TIERS } from "@/data/courses-curriculum";
import { getCourseBySlug, getWebsiteSettings, listCourses } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { courseSchema } from "@/lib/seo/structured-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return listCourses().map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourseBySlug((await params).slug);
  if (!course) return { title: "Course not found" };
  return buildPageMetadata({
    title: `${course.title} | Natural Vastu`,
    description: `${course.short_description} Taught by Ajay Gaurh in Kanpur and online.`,
    path: `/courses/${course.slug}`,
    image: course.image_url,
    imageAlt: course.title,
  });
}

export default async function CourseDetailPage({ params }: Props) {
  const course = getCourseBySlug((await params).slug);
  if (!course) notFound();

  const settings = getWebsiteSettings();
  const isVastuProgram = course.slug === "foundations-of-vedic-vastu";
  const otherCourses = listCourses().filter((item) => item.id !== course.id);

  const facts = [
    ["Instructor", `${settings.founder_name} (${settings.founder_qualification})`],
    ["Format", course.mode_of_learning],
    ["Duration", course.duration],
    ["Schedule", course.show_schedule ? course.approved_schedule : "Shared on enquiry"],
    ["Course fee", course.show_fee ? course.approved_fee : "Confirmed on enquiry"],
  ];

  const syllabusItems = isVastuProgram
    ? COURSE_TIERS.map((tier) => ({
        id: tier.id,
        title: `${tier.title} Track · ${tier.modules} Modules (${tier.hours} Hours / ${tier.months} Months · ${tier.fee})`,
        content: (
          <div className="space-y-3">
            <p className="font-medium text-ink">Study kit: {tier.kit}</p>
            <dl className="space-y-2.5">
              {tier.adds.map((m) => (
                <div key={m.label} className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-ink">{m.label}</dt>
                  <dd>{m.topics}</dd>
                </div>
              ))}
            </dl>
          </div>
        ),
      }))
    : [
        {
          id: "nadi-1",
          title: "Parashari Fundamentals & House Readings",
          content:
            "Planetary strengths, house significations, Dasha sequences and transit evaluation using practical chart examples.",
        },
        {
          id: "nadi-2",
          title: "Bhrigu Nandi Nadi (BNN) & Nakshatra Nadi",
          content:
            "Directional planetary combinations, progression methods and constellation-level chart interpretation.",
        },
        {
          id: "nadi-3",
          title: "Applied Astro-Vastu Integration",
          content:
            "Relating individual chart observations to spatial zones within residential and commercial layouts.",
        },
      ];

  return (
    <>
      <JsonLd
        data={courseSchema(
          course,
          course.show_fee && course.approved_fee ? course.approved_fee : undefined
        )}
      />
      <EditorialHero
        title={course.title}
        description={course.short_description}
        breadcrumbs={[{ label: "Learning", href: "/courses" }, { label: course.title }]}
        image={{
          src: course.image_url,
          alt: isVastuProgram
            ? "Marble scales of an astronomical instrument at Jantar Mantar, Jaipur"
            : "Stacked palm-leaf manuscripts with inscribed writing",
        }}
        caption="Illustrative photograph."
      >
        <LinkButton href="#enrol-form">Enquire about Enrolment</LinkButton>
      </EditorialHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-6">
            <div>
              <h2 className="type-sub">What the program covers</h2>
              <p className="mt-3 whitespace-pre-line text-muted">{course.curriculum_overview}</p>
            </div>

            <dl className="type-small border-t border-line">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[1fr_2fr] gap-4 border-b border-line py-3.5"
                >
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <h2 className="type-sub mb-6">Modules and curriculum</h2>
              <Accordion name="course-curriculum" items={syllabusItems} />
            </div>
          </div>

          <div id="enrol-form" className="lg:col-span-6">
            <div className="rounded-base bg-ivory p-5 md:p-8 lg:sticky lg:top-28">
              <h2 className="type-sub">Ask about joining this program</h2>
              <p className="type-small mt-2 mb-6 text-muted">
                Let us know your preferred mode (offline or online) and background so we can share
                upcoming batch timing.
              </p>
              <CourseEnquiryForm courseId={course.id} courseTitle={course.title} />
            </div>
          </div>
        </div>
      </Section>

      {otherCourses.length > 0 && (
        <Section tone="ivory">
          <SectionHeading title="Other learning programs" />
          <ul className="border-t border-line">
            {otherCourses.map((item) => (
              <li key={item.id} className="border-b border-line">
                <Link
                  href={`/courses/${item.slug}`}
                  className="group grid gap-x-12 gap-y-2 py-6 md:grid-cols-[2fr_3fr]"
                >
                  <h3 className="type-item transition-colors group-hover:text-teal">{item.title}</h3>
                  <p className="type-small text-muted">{item.short_description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
