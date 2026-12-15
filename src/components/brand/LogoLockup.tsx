import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoLockupProps {
  companyName: string;
  tagline: string;
  logoUrl: string;
  variant?: "light" | "dark";
  href?: string;
  className?: string;
}

export function LogoLockup({
  companyName,
  tagline,
  logoUrl,
  variant = "light",
  href = "/",
  className,
}: LogoLockupProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]",
        className
      )}
      aria-label={`${companyName} — ${tagline}`}
    >
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center",
          isDark ? "rounded-[4px] bg-white px-2.5 py-1.5" : ""
        )}
      >
        <Image
          src={logoUrl}
          alt={`${companyName} logo`}
          width={72}
          height={48}
          className="h-11 w-auto object-contain sm:h-12"
          priority
        />
      </div>
      <div className="min-w-0 flex flex-col leading-none">
        <span
          className={cn(
            "truncate text-[15px] font-semibold tracking-tight sm:text-[16px]",
            isDark ? "text-white" : "text-[#202422]"
          )}
        >
          {companyName}
        </span>
        <span
          className={cn(
            "mt-1 truncate text-[11px] font-normal sm:text-[11.5px]",
            isDark ? "text-[#C9D8D6]" : "text-[#606762]"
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
