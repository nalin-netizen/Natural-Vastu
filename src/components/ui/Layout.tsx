import { cn } from "@/lib/utils";

type Tone = "white" | "ivory" | "stone" | "teal";

const tones: Record<Tone, string> = {
  white: "bg-white text-ink",
  ivory: "bg-ivory text-ink",
  stone: "bg-stone text-ink",
  teal: "on-teal bg-teal-deep text-white",
};

/** Shared page grid: content is at most 1360px wide with 20, 32, 48 and 64px gutters. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1488px] px-5 md:px-8 lg:px-12 xl:px-16", className)}>
      {children}
    </div>
  );
}

/** Page band. Dividers between bands come from `data-tone` in globals.css. */
export function Section({
  tone = "white",
  id,
  children,
}: {
  tone?: Tone;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-tone={tone} className={cn("py-14 md:py-16 lg:py-20 xl:py-24", tones[tone])}>
      <Container>{children}</Container>
    </section>
  );
}

interface HeadingProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function SectionHeading({ title, description, action }: HeadingProps) {
  return (
    <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12 lg:mb-10">
      <div>
        <h2 className="type-section max-w-[28ch]">{title}</h2>
        {description && <p className="mt-3 max-w-[60ch] text-balance text-muted">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Heading in the first four columns, content in the remaining eight. */
export function SplitSection({
  tone,
  id,
  title,
  description,
  action,
  children,
}: HeadingProps & { tone?: Tone; id?: string; children: React.ReactNode }) {
  return (
    <Section tone={tone} id={id}>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="type-section max-w-[18ch]">{title}</h2>
          {description && <p className="mt-3 max-w-[44ch] text-muted">{description}</p>}
          {action && <div className="mt-6">{action}</div>}
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </Section>
  );
}
