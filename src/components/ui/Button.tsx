import Link from "next/link";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "inverse" | "inverse-outline";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-base px-6 text-sm font-semibold transition-[color,background-color,border-color,transform] active:translate-y-px aria-disabled:cursor-default aria-disabled:opacity-85";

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

export const buttonClasses = (variant: Variant = "primary", className?: string) =>
  cn(base, variants[variant], className);

export function LinkButton({
  href,
  variant = "primary",
  className,
  children,
}: LinkProps & { variant?: Variant }) {
  const classes = buttonClasses(variant, className);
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

/** Both labels share one grid cell, so the button keeps its width. It stays focusable while busy. */
export function SubmitButton({
  loading,
  loadingLabel,
  children,
}: {
  loading: boolean;
  loadingLabel: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      aria-disabled={loading}
      className={buttonClasses("primary", "w-full sm:w-auto")}
    >
      <span className="grid place-items-center *:[grid-area:1/1]">
        <span className={cn(loading && "invisible")}>{children}</span>
        <span className={cn("inline-flex items-center gap-2", !loading && "invisible")}>
          <LoaderCircle className={cn("size-4", loading && "animate-spin")} aria-hidden="true" />
          {loadingLabel}
        </span>
      </span>
    </button>
  );
}

/** Link-styled label for use inside a larger link that carries the `group` class. */
export function LinkCue({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm font-semibold text-teal", className)}>
      <span className="underline decoration-teal/35 underline-offset-[6px] transition-colors group-hover:decoration-current">
        {children}
      </span>
      <ArrowRight
        className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
        aria-hidden="true"
      />
    </span>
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
