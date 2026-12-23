import type { Metadata } from "next";
import Link from "next/link";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { CourseComparison } from "@/components/learning/CourseComparison";
import { DirectionExplorer } from "@/components/learning/DirectionExplorer";
import { PanchTatvaExplorer } from "@/components/learning/PanchTatvaExplorer";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton, LinkCue } from "@/components/ui/Button";
import { Section, SectionHeading, SplitSection } from "@/components/ui/Layout";
import { getWebsiteSettings, listCourses } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { faqPageSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Vastu Shastra & Astrology Courses | Natural Vastu",
  description:
    "Learn Vastu Shastra and Astrology with Ajay Gaurh in Kanpur or online. Compare Beginner, Advance and Professional tracks with transparent modules and fees.",
  path: "/courses",
  image: "/images/course-vastu-study.jpg",
  imageAlt: "Vastu Shastra and Astrology course materials and brass compass",
});

const courseFaqs = [
  {
    id: "course-mode",
    title: "Are classes available both online and offline?",
    content:
      "Yes. Ajay Gaurh teaches offline and online batches, scheduled for 2 hours a day, 3 days a week across Beginner, Advance and Professional tracks.",
  },
  {
    id: "course-kit",
    title: "What study materials and tools are included?",
    content:
      "Beginner and Advance tiers include a bag, compass, geometry box, set of yantras and Vastu chakra; the Professional tier adds an energy detector and toolkit.",
  },
  {
    id: "course-progression",
    title: "Do higher tiers include the foundational modules?",
    content:
      "Yes. Advance covers Modules 1 to 8, and Professional spans all 12 modules with case-study discussions and practical site analysis.",
  },
];

export default function CoursesPage() {
  const settings = getWebsiteSettings();

  return (
    <>
      <JsonLd data={faqPageSchema(courseFaqs, "/courses")} />
      <EditorialHero
        eyebrow="Learning and Mentorship"
        title="Knowledge that brings understanding."
        description={`${settings.founder_name} has taught Vastu Shastra and Astrology for over eight years across offline and online classrooms, using worked layouts and real charts.`}
        breadcrumbs={[{ label: "Learning" }]}
        image={{
          src: "/images/course-vastu-study.jpg",
          alt: "Vastu course workbook, architectural plans and brass compass",
        }}
        caption="Beginner (4 modules), Advance (8 modules) and Professional (12 modules) tracks."
      >
        <LinkButton href="/contact">Ask about upcoming batches</LinkButton>
        <LinkButton href="#basics" variant="secondary">
          Explore the basics
        </LinkButton>
      </EditorialHero>

      <Section>
        <SectionHeading
          title="Vastu Professional Courses"
          description="Transparent duration, hours, study kits and course fees directly from the official program syllabus."
        />
        <CourseComparison />
      </Section>

      <Section tone="ivory">
        <SectionHeading
          title="Programs and mentorship"
          description="Explore each structured syllabus and submit an enrolment enquiry."
        />
        <ul className="grid border-y border-line max-md:divide-y max-md:divide-line md:grid-cols-2 md:divide-x md:divide-line">
          {listCourses().map((course) => (
            <li key={course.id} className="md:px-8 md:first:pl-0 md:last:pr-0 lg:px-12 lg:first:pl-0 lg:last:pr-0">
              <Link href={`/courses/${course.slug}`} className="group flex h-full flex-col py-6 md:py-8">
                <h3 className="type-sub transition-colors group-hover:text-teal">{course.title}</h3>
                <p className="mt-2 mb-5 max-w-[56ch] text-muted">{course.short_description}</p>
                <p className="type-caption mt-auto mb-5 text-muted">{course.mode_of_learning}</p>
                <LinkCue>View curriculum and enrol</LinkCue>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="basics">
        <SectionHeading
          title="Eight directions and the five elements"
          description="These are traditional Vastu associations shared for general learning rather than scientifically established predictions."
        />
        <DirectionExplorer />
        <div className="mt-12 lg:mt-16">
          <h3 className="type-sub mb-6">Panch Tatva, the five elements</h3>
          <PanchTatvaExplorer />
        </div>
      </Section>

      <SplitSection tone="ivory" title="Course questions">
        <Accordion name="course-faqs" items={courseFaqs} />
      </SplitSection>

      <ConsultationCta />
    </>
  );
}
