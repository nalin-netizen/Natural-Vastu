import { CompactHero } from "@/components/heroes/CompactHero";
import { Section } from "@/components/ui/Layout";

export function LegalPage({
  title,
  description,
  sections,
}: {
  title: string;
  description: string;
  sections: { heading: string; body: React.ReactNode }[];
}) {
  return (
    <>
      <CompactHero title={title} description={description} breadcrumbs={[{ label: title }]} />
      <Section>
        <div className="border-b border-line">
          {sections.map((section) => (
            <section
              key={section.heading}
              className="grid gap-x-16 gap-y-3 border-t border-line py-8 lg:grid-cols-12"
            >
              <h2 className="type-item lg:col-span-4">{section.heading}</h2>
              <div className="max-w-[68ch] text-muted lg:col-span-8">{section.body}</div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
