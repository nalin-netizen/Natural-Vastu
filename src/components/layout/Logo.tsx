import Link from "next/link";
import { WEBSITE_SETTINGS } from "@/data/static-site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center focus-visible:outline-offset-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={WEBSITE_SETTINGS.logo_transparent_url}
        alt={`${WEBSITE_SETTINGS.company_name} home`}
        width={400}
        height={276}
        fetchPriority="low" // the stylesheet and lead photograph come first
        className={cn("w-auto object-contain mix-blend-multiply", className)}
      />
    </Link>
  );
}
