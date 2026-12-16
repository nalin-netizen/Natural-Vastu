import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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
          <h2 className="nv-editorial-h2 max-w-xl text-white">{heading}</h2>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={primaryHref}
              className="group inline-flex h-[48px] items-center gap-2 rounded-[2px] bg-white px-6 text-[14px] font-medium whitespace-nowrap text-[#173C3B] transition-colors duration-200 hover:bg-[#F7F6F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex h-[48px] items-center justify-center rounded-[2px] border border-white/30 px-6 text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
