import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { WEBSITE_SETTINGS } from "@/data/static-site";
import { formatPhoneHref } from "@/lib/utils";

interface ConsultationCtaBannerProps {
  heading?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
}

/**
 * V13.0 Section 24 — Deep Forest Teal Consultation CTA Band with subtle directional motif.
 */
export function ConsultationCtaBanner({
  heading = "A better understanding of your space begins with a conversation.",
  description = "Connect with Natural Vastu for personalized consultation and guidance tailored to your home, workplace, or industrial site.",
  primaryHref = "/book-consultation",
  primaryLabel = "Book Your Consultation",
}: ConsultationCtaBannerProps) {
  return (
    <section className="relative overflow-hidden border-t border-[#A68A55]/45 bg-[#173C3B] py-14 text-white lg:py-20">
      {/* Subtle geometric compass motif on far right */}
      <svg
        viewBox="0 0 240 240"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-12 hidden h-72 w-72 -translate-y-1/2 opacity-15 lg:block"
      >
        <circle cx="120" cy="120" r="100" fill="none" stroke="#A68A55" strokeWidth="1" />
        <circle cx="120" cy="120" r="72" fill="none" stroke="#FFFFFF" strokeWidth="0.75" strokeDasharray="3 4" />
        <line x1="120" y1="10" x2="120" y2="230" stroke="#FFFFFF" strokeWidth="0.75" />
        <line x1="10" y1="120" x2="230" y2="120" stroke="#FFFFFF" strokeWidth="0.75" />
      </svg>

      <div className="nv-container relative z-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.1em] text-[#E9E2D5] uppercase">
              Personalized Consultation
            </p>
            <h2 className="nv-h2 mt-2 text-white">{heading}</h2>
            <p className="mt-3 max-w-[54ch] text-[15.5px] leading-relaxed text-[#D7E4E1]">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href={primaryHref}
              className="group inline-flex h-12 items-center gap-2 rounded-[3px] bg-white px-6 text-[14px] font-semibold whitespace-nowrap text-[#173C3B] transition-colors duration-180 hover:bg-[#F8F6F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                aria-hidden="true"
              />
            </Link>
            <a
              href={formatPhoneHref(WEBSITE_SETTINGS.phone_primary)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[3px] border border-white/40 px-5 text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-180 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
