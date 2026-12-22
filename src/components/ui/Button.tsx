import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "inverse" | "inverse-outline";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-base px-6 text-sm font-semibold transition-all duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-55";

const variants: Record<Variant, string> = {
  primary: "bg-teal text-white hover:bg-teal-deep",
  secondary: "border border-line bg-white text-ink hover:border-teal hover:text-teal",
  inverse: "bg-white text-teal-deep hover:bg-ivory",
  "inverse-outline": "border border-white/45 text-white hover:border-white hover:bg-white/10",
};

const isInternal = (href: string) => href.startsWith("/");
const externalProps = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

interface LinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export function LinkButton({
  href,
  variant = "primary",
  className,
  children,
}: LinkProps & { variant?: Variant }) {
  const classes = cn(base, variants[variant], className);
  return isInternal(href) ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes} {...externalProps(href)}>
      {children}
    </a>
  );
}

export function SubmitButton({
  loading,
  children,
}: {
  loading: boolean;
  children: React.ReactNode;
}) {
  return (
    <button type="submit" disabled={loading} className={cn(base, variants.primary, "w-full sm:w-auto")}>
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
      {loading ? "Sending" : children}
    </button>
  );
}

export function TextLink({
  href,
  className,
  onDark = false,
  children,
}: LinkProps & { onDark?: boolean }) {
  const classes = cn(
    "group/link inline-flex min-h-6 items-center gap-2 text-sm font-semibold transition-colors",
    onDark ? "text-white hover:text-on-teal" : "text-teal hover:text-teal-deep",
    className
  );
  const content = (
    <>
      <span
        className={cn(
          "underline underline-offset-[6px] transition-colors group-hover/link:decoration-current",
          onDark ? "decoration-white/40" : "decoration-teal/35"
        )}
      >
        {children}
      </span>
      <ArrowRight
        className="size-4 shrink-0 transition-transform group-hover/link:translate-x-1"
        aria-hidden="true"
      />
    </>
  );
  return isInternal(href) ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <a href={href} className={classes} {...externalProps(href)}>
      {content}
    </a>
  );
}
