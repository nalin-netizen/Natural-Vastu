import Link from "next/link";

interface ConsultationCtaBannerProps {
  heading?: string;
  description?: string;
}

export function ConsultationCtaBanner({
  heading = "Let's discuss your space.",
  description = "Share your property details and requirements with Natural Vastu to enquire about personalized Vastu guidance.",
}: ConsultationCtaBannerProps) {
  return (
    <section className="bg-[#123B3C] py-16 text-white lg:py-20">
      <div className="nv-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="nv-h2 text-white">{heading}</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#D5E0DF]">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/book-consultation"
              className="inline-flex items-center justify-center rounded-[4px] bg-white px-6 py-3 text-[14.5px] font-medium text-[#123B3C] transition-colors duration-200 hover:bg-[#F5F4F0]"
            >
              Book a consultation
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[4px] border border-white/60 px-6 py-3 text-[14.5px] font-medium text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
            >
              Contact our team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
