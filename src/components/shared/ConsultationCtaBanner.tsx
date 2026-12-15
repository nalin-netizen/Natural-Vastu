import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ConsultationCtaBannerProps {
  heading?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function ConsultationCtaBanner({
  heading = "Let's talk about your space.",
  primaryHref = "/book-consultation",
  primaryLabel = "Book a consultation",
  secondaryHref = "/contact",
  secondaryLabel = "Contact us",
}: ConsultationCtaBannerProps) {
  return (
    <section className="border-t border-[#D9DEDA] bg-[#173C3B] py-14 text-white lg:py-16">
      <div className="nv-container">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <h2 className="nv-h2 max-w-xl text-white">{heading}</h2>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={primaryHref}
              className="inline-flex h-[48px] items-center gap-2 rounded-[2px] bg-white px-6 text-[14px] font-medium whitespace-nowrap text-[#173C3B] transition-colors duration-200 hover:bg-[#F7F6F2]"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex h-[48px] items-center justify-center rounded-[2px] border border-white/30 px-6 text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
