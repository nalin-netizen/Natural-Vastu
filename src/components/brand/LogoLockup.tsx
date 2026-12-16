import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoLockupProps {
  companyName: string;
  tagline: string;
  logoUrl: string;
  variant?: "light" | "dark";
  showText?: boolean;
  href?: string;
  className?: string;
}

export function LogoLockup({
  companyName,
  tagline,
  logoUrl,
  variant = "light",
  showText = true,
  href = "/",
  className,
}: LogoLockupProps) {
  const isDark = variant === "dark";

  if (!showText) {
    return (
      <Link
        href={href}
        className={cn(
          "inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]",
          className
        )}
        aria-label={`${companyName} — Home`}
      >
        <div className="relative h-[44px] w-[124px] shrink-0 md:h-[48px] md:w-[140px] lg:h-[52px] lg:w-[156px]">
          <Image
            src={logoUrl}
            alt={`${companyName} logo`}
            fill
            sizes="(max-width: 768px) 124px, (max-width: 1024px) 140px, 156px"
            className="object-contain object-left"
            priority
          />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex max-w-full min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]",
        className
      )}
      aria-label={`${companyName} — ${tagline}`}
    >
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center",
          isDark ? "rounded-[4px] bg-[#F8F7F4] px-2.5 py-1.5" : ""
        )}
      >
        <div className="relative aspect-[1328/916] w-[54px] shrink-0 sm:w-[60px]">
          <Image
            src={logoUrl}
            alt={`${companyName} logo`}
            fill
            sizes="120px"
            className="object-contain"
            priority
          />
        </div>
      </div>

      <div className="min-w-0 flex flex-col leading-none">
        <span
          className={cn(
            "truncate text-[15px] font-semibold tracking-tight sm:text-[15.5px]",
            isDark ? "text-white" : "text-[#202422]"
          )}
        >
          {companyName}
        </span>
        <span
          className={cn(
            "mt-1 truncate text-[11px] font-normal",
            isDark ? "text-[#C9D6D2]" : "text-[#626A65]"
          )}
        >
          {tagline === "VASTU & ASTROLOGY CONSULTANCY"
            ? "Vastu & Astrology Consultancy"
            : tagline}
        </span>
      </div>
    </Link>
  );
}
