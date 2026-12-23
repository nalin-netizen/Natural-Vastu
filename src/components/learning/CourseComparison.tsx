import { Accordion } from "@/components/ui/Accordion";
import { CLASS_SCHEDULE, COURSE_TIERS } from "@/data/courses-curriculum";

const rows: { label: string; value: (tier: (typeof COURSE_TIERS)[number]) => string }[] = [
  { label: "Modules", value: (t) => String(t.modules) },
  { label: "Teaching hours", value: (t) => String(t.hours) },
  { label: "Length", value: (t) => `${t.months} months` },
  { label: "Study kit", value: (t) => t.kit },
  { label: "Full course fee", value: (t) => t.fee },
];

export function CourseComparison() {
  return (
    <>
      <table className="hidden w-full table-fixed border-t border-line text-left md:table">
        <caption className="sr-only">Vastu professional courses compared</caption>
        <thead>
          <tr className="border-b border-line">
            <td className="w-1/5" />
            {COURSE_TIERS.map((tier) => (
              <th key={tier.id} scope="col" className="type-item py-5 pr-8 font-semibold">
                {tier.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="type-small align-top">
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-line">
              <th scope="row" className="py-4 pr-6 font-normal text-muted">
                {row.label}
              </th>
              {COURSE_TIERS.map((tier) => (
                <td key={tier.id} className="py-4 pr-8 font-medium">
                  {row.value(tier)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="space-y-10 md:hidden">
        {COURSE_TIERS.map((tier) => (
          <section key={tier.id}>
            <h3 className="type-item">{tier.title}</h3>
            <dl className="type-small mt-3 border-t border-line">
              {rows.map((row) => (
                <div key={row.label} className="grid grid-cols-[2fr_3fr] gap-4 border-b border-line py-3">
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="font-medium">{row.value(tier)}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <p className="type-small mt-5 text-muted">
        Classes run {CLASS_SCHEDULE}. Each course includes the modules of the one before it, with
        case studies and practical site analysis.
      </p>

      <h3 className="type-sub mt-12 mb-6">What each course adds</h3>
      <Accordion
        name="curriculum"
        items={COURSE_TIERS.map((tier) => ({
          id: tier.id,
          title: `${tier.title}: ${tier.adds[0]?.label} to ${tier.modules}`,
          content: (
            <dl className="space-y-3">
              {tier.adds.map((module) => (
                <div key={module.label} className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
                  <dt className="font-medium text-ink">{module.label}</dt>
                  <dd>{module.topics}</dd>
                </div>
              ))}
            </dl>
          ),
        }))}
      />
    </>
  );
}
