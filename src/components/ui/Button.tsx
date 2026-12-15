import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonArrow = "none" | "right" | "up-right";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#125D60] text-white border border-transparent hover:bg-[#173C3B] active:bg-[#173C3B]",
  secondary:
    "bg-transparent text-[#1D211F] border border-[#1D211F] hover:border-[#125D60] hover:text-[#125D60]",
  ghost:
    "bg-transparent text-[#125D60] border border-transparent hover:bg-[#F7F6F2] hover:text-[#173C3B]",
  danger:
    "bg-[#991B1B] text-white border border-transparent hover:bg-[#7F1D1D]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[13px]",
  md: "h-[46px] px-5 text-[14px]",
  lg: "h-[48px] px-6 text-[14.5px]",
};

const baseStyles =
  "group inline-flex items-center justify-center gap-2 rounded-[4px] font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60] disabled:pointer-events-none disabled:opacity-55";

function ArrowIcon({ arrow }: { arrow: ButtonArrow }) {
  if (arrow === "up-right") {
    return (
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    );
  }
  if (arrow === "right") {
    return (
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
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
  return (
    <button
      disabled={disabled || loading}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...rest}
    >
      {loading ? (
        <LoaderCircle className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
      ) : (
        icon
      )}
      <span>{children}</span>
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
  return (
    <Link
      href={href}
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
    >
      {icon}
      <span>{children}</span>
      <ArrowIcon arrow={arrow} />
    </Link>
  );
}
