import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-12 xl:px-16", className)}>
      {children}
    </div>
  );
}

export function Section({
  tone = "white",
  id,
  className,
  children,
}: {
  tone?: "white" | "ivory" | "stone" | "teal";
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const toneClass =
    tone === "ivory"
      ? "bg-ivory text-ink"
      : tone === "stone"
        ? "bg-stone text-ink"
        : tone === "teal"
          ? "on-teal bg-teal-deep text-white"
          : "bg-white text-ink";

  return (
    <section id={id} className={cn("py-14 md:py-20 lg:py-24", toneClass, className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  onDark = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  onDark?: boolean;
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between lg:mb-12">
      <div>
        {eyebrow && (
          <p className={cn("eyebrow mb-2.5", onDark ? "text-on-teal" : "text-teal")}>{eyebrow}</p>
        )}
        <h2 className="type-section max-w-[24ch]">{title}</h2>
        {description && (
          <p className={cn("mt-3 max-w-[58ch]", onDark ? "text-on-teal" : "text-muted")}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
