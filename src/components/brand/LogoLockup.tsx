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
          isDark ? "rounded-[2px] bg-[#F7F6F2] px-2.5 py-1.5" : ""
        )}
      >
        <div
          className={cn(
            "relative aspect-[1328/916] shrink-0",
            showText
              ? "w-[54px] sm:w-[60px]"
              : "w-[150px] sm:w-[165px] lg:w-[180px] xl:w-[200px]"
          )}
        >
          <Image
            src={logoUrl}
            alt={`${companyName} logo`}
            fill
            sizes={
              showText
                ? "120px"
                : "(max-width: 640px) 150px, (max-width: 1024px) 165px, (max-width: 1280px) 180px, 200px"
            }
            className="object-contain"
            priority
          />
        </div>
      </div>

      {showText && (
        <div className="min-w-0 flex flex-col leading-none">
          <span
            className={cn(
              "truncate text-[15px] font-semibold tracking-tight sm:text-[15.5px]",
              isDark ? "text-white" : "text-[#1D211F]"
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
      )}
    </Link>
  );
}
