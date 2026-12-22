import type { Metadata } from "next";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { CourseComparison } from "@/components/learning/CourseComparison";
import { DirectionExplorer } from "@/components/learning/DirectionExplorer";
import { PanchTatvaExplorer } from "@/components/learning/PanchTatvaExplorer";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Layout";
import { getWebsiteSettings, listCourses } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Vastu and Astrology courses",
  description:
    "Vastu professional courses at Beginner, Advance and Professional level, with fees and curriculum, plus Astrology mentorship with Ajay Gaurh.",
  alternates: { canonical: "/courses" },
};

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

      <Section tone="white" className="border-b border-line">
        <SectionHeading
          eyebrow="Structured Curriculum"
          title="Vastu Professional Courses"
          description="Transparent duration, hours, study kits and course fees directly from the official program syllabus."
        />
        <CourseComparison />
      </Section>

      <Section tone="stone" className="border-b border-line">
        <SectionHeading
          eyebrow="Program Pathways"
          title="Available programs and mentorship"
          description="Explore each structured syllabus and submit an enrolment enquiry."
        />
        <ul className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {listCourses().map((course) => (
            <li key={course.id} className="flex flex-col border border-line bg-white p-7">
              <p className="eyebrow text-teal">{course.mode_of_learning}</p>
              <h3 className="type-sub mt-2">{course.title}</h3>
              <p className="mt-3 flex-1 text-muted">{course.short_description}</p>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
                <span className="text-muted">Duration: {course.duration}</span>
                <TextLink href={`/courses/${course.slug}`}>View curriculum</TextLink>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="basics" tone="ivory" className="border-b border-line">
        <SectionHeading
          eyebrow="Foundational Concepts"
          title="Eight directions and the five elements"
          description="These are traditional Vastu associations shared for general learning rather than scientifically established predictions."
        />
        <DirectionExplorer />
        <div className="mt-12 lg:mt-16">
          <h3 className="type-sub mb-5">Panch Tatva, the five elements</h3>
          <PanchTatvaExplorer />
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-2 text-teal">Questions</p>
            <h2 className="type-section">Course FAQs</h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion name="course-faqs" items={courseFaqs} />
          </div>
        </div>
      </Section>

      <ConsultationCta />
    </>
  );
}
