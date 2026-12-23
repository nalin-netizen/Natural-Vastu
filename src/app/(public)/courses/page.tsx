import type { Metadata } from "next";
import Link from "next/link";
import { EditorialHero } from "@/components/heroes/EditorialHero";
import { CourseComparison } from "@/components/learning/CourseComparison";
import { CompassExplorer } from "@/components/learning/CompassExplorer";
import { PanchTatva } from "@/components/learning/PanchTatva";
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
  image: "/images/jantar-mantar-marble.jpg",
  imageAlt: "Marble scales of an astronomical instrument at Jantar Mantar, Jaipur",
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
        title="Knowledge that brings understanding."
        description={`${settings.founder_name} has taught Vastu Shastra and Astrology for over eight years in Kanpur and online.`}
        breadcrumbs={[{ label: "Learning" }]}
        image={{
          src: "/images/jantar-mantar-marble.jpg",
          alt: "Marble scales of an astronomical instrument at Jantar Mantar, Jaipur",
        }}
        caption="Jantar Mantar, Jaipur, where directions and the sky were studied by observation. Illustrative photograph."
      >
        <LinkButton href="/contact">Ask about upcoming batches</LinkButton>
        <LinkButton href="#basics" variant="secondary">
          Explore the basics
        </LinkButton>
      </EditorialHero>

      <Section>
        <SectionHeading
          title="Vastu Professional Courses"
          description="Three levels compared by modules, hours, study kit and fee."
        />
        <CourseComparison />
      </Section>

      <Section tone="ivory">
        <SectionHeading
          title="Programmes"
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
          title="Begin with the eight directions"
          description="Traditional associations shared for general learning, not scientific predictions."
        />
        <CompassExplorer action={{ href: "/book-consultation", label: "Discuss your floor plan" }} />
        <div className="mt-12 lg:mt-16">
          <h3 className="type-sub mb-6">Panch Tatva, the five elements</h3>
          <PanchTatva />
        </div>
      </Section>

      <SplitSection tone="ivory" title="Course questions">
        <Accordion name="course-faqs" items={courseFaqs} />
      </SplitSection>

      <ConsultationCta />
    </>
  );
}
