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
      <CompactHero
        eyebrow="Practice Information"
        title={title}
        description={description}
        breadcrumbs={[{ label: title }]}
      />
      <Section tone="white">
        <div className="max-w-[68ch] space-y-10">
          {sections.map((section) => (
            <section key={section.heading} className="border-t border-line pt-6 first:border-t-0 first:pt-0">
              <h2 className="type-item">{section.heading}</h2>
              <div className="mt-3 text-muted">{section.body}</div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
