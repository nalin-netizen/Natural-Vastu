import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * V12 4-Variant Button & Icon System:
 * 1. primary        -> Filled teal action
 * 2. secondary      -> Outlined dark-on-light (or secondary-light on dark surfaces)
 * 3. link           -> Minimal architectural text-link with 4px arrow glide
 * 4. icon           -> 44x44 accessible icon-only control
 */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "secondary-light"
  | "link"
  | "icon"
  | "ghost"
  | "danger";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonArrow = "none" | "right" | "up-right";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#125D60] text-white border border-transparent hover:bg-[#173C3B] active:translate-y-[1px]",
  secondary:
    "bg-white text-[#202422] border border-[#202422] hover:border-[#125D60] hover:text-[#125D60] active:translate-y-[1px]",
  "secondary-light":
    "bg-transparent text-white border border-white/45 hover:border-white hover:bg-white/10 active:translate-y-[1px]",
  link:
    "bg-transparent text-[#125D60] border-b border-current rounded-none px-0 h-auto pb-0.5 hover:text-[#173C3B]",
  icon:
    "bg-white/95 text-[#202422] border border-[#D9DEDA] hover:border-[#125D60] hover:text-[#125D60] active:scale-[0.97] p-0",
  ghost:
    "bg-transparent text-[#125D60] border border-transparent hover:bg-[#F8F7F4] hover:text-[#173C3B]",
  danger:
    "bg-[#991B1B] text-white border border-transparent hover:bg-[#7F1D1D]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 px-3.5 text-[13px]",
  md: "h-11 px-5 text-[14px]",
  lg: "h-12 px-6 text-[14.5px]",
};

const baseStyles =
  "group inline-flex items-center justify-center gap-2 rounded-[2px] font-semibold whitespace-nowrap transition-[background-color,border-color,color,transform] duration-180 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60] disabled:pointer-events-none disabled:opacity-55";

function ArrowIcon({ arrow }: { arrow: ButtonArrow }) {
  if (arrow === "up-right") {
    return (
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
        aria-hidden="true"
      />
    );
  }
  if (arrow === "right") {
    return (
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-180 group-hover:translate-x-[4px]"
        aria-hidden="true"
      />
    );
  }
  return null;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: ButtonArrow;
  loading?: boolean;
  icon?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "lg",
  arrow = "none",
  loading = false,
  icon,
  children,
  className,
  disabled,
  ...rest
}: ButtonProps) {
  const resolvedSize =
    variant === "link" ? "" : variant === "icon" ? "h-11 w-11" : sizeStyles[size];

  return (
    <button
      disabled={disabled || loading}
      className={cn(baseStyles, variantStyles[variant], resolvedSize, className)}
      {...rest}
    >
      {loading ? (
        <LoaderCircle className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
      ) : (
        icon
      )}
      {children && <span>{children}</span>}
      {!loading && <ArrowIcon arrow={arrow} />}
    </button>
  );
}

interface LinkButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: ButtonArrow;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "lg",
  arrow = "none",
  icon,
  children,
  className,
}: LinkButtonProps) {
  const resolvedSize =
    variant === "link" ? "" : variant === "icon" ? "h-11 w-11" : sizeStyles[size];

  return (
    <Link
      href={href}
      className={cn(baseStyles, variantStyles[variant], resolvedSize, className)}
    >
      {icon}
      <span>{children}</span>
      <ArrowIcon arrow={arrow} />
    </Link>
  );
}
