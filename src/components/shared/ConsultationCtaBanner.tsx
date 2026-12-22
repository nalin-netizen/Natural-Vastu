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
  heading = "Let's understand your space.",
  primaryHref = "/book-consultation",
  primaryLabel = "Book a Consultation",
  secondaryHref = "/contact",
  secondaryLabel = "Contact us",
}: ConsultationCtaBannerProps) {
  return (
    <section className="border-t border-white/18 bg-[#173C3B] py-14 text-white lg:py-18">
      <div className="nv-container">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-[12px] font-medium tracking-[0.1em] text-[#A9D5D6] uppercase">
              Consultation
            </p>
            <h2 className="nv-h2 mt-2 max-w-xl text-white">{heading}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href={primaryHref}
              className="group inline-flex h-12 items-center gap-2 rounded-[2px] bg-white px-6 text-[14px] font-semibold whitespace-nowrap text-[#173C3B] transition-colors duration-180 hover:bg-[#F8F7F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex h-12 items-center justify-center rounded-[2px] border border-white/40 px-6 text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-180 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
