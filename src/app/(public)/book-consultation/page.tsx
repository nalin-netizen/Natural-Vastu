import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ConsultationBookingForm } from "@/components/forms/ConsultationBookingForm";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings, listServices } from "@/data/static-site";
import { formatPhoneHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Book a Vastu Consultation | Natural Vastu Kanpur",
  description:
    "Submit a consultation enquiry for residential, commercial, industrial, or plot Vastu assessment with Ajay Gaurh at Natural Vastu.",
  alternates: { canonical: "/book-consultation" },
};

export default function BookConsultationPage() {
  const settings = getWebsiteSettings();
  const services = listServices();

  return (
    <>
      <InternalHero
        eyebrow="Consultation enquiry"
        title="Book a personalized Vastu consultation."
        description="Share your property details and requirements below. Our consultancy team reviews every enquiry and coordinates scheduling directly."
        breadcrumbs={[{ label: "Book Consultation" }]}
        asideSlot={
          <div className="border border-[#D9DEDA] bg-white p-6">
            <p className="nv-eyebrow text-[#125D60]">Consultancy desk</p>
            <p className="mt-2 text-[15px] font-medium text-[#202422]">
              {settings.founder_name} · {settings.city}, {settings.state}
            </p>
            <p className="mt-1.5 text-[14px] text-[#626A65]">
              Direct enquiries: {settings.phone_primary} · {settings.email_official}
            </p>
          </div>
        }
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Suspense fallback={null}>
                <ConsultationBookingForm
                  services={services.map((s) => s.title)}
                />
              </Suspense>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#D9DEDA] bg-[#F8F7F4] p-7">
                <p className="nv-eyebrow text-[#125D60]">What happens next</p>
                <ol className="mt-4 space-y-4 text-[14.5px] leading-relaxed text-[#626A65]">
                  <li>
                    <strong className="text-[#202422]">1. Enquiry logged:</strong> You
                    receive a unique reference number immediately upon submission.
                  </li>
                  <li>
                    <strong className="text-[#202422]">2. Review &amp; contact:</strong>{" "}
                    Our team reviews your property details and contacts you by phone or
                    email.
                  </li>
                  <li>
                    <strong className="text-[#202422]">3. Confirmed scheduling:</strong>{" "}
                    Consultation date and mode are finalized only after mutual
                    coordination.
                  </li>
                </ol>
              </div>

              <div className="border border-[#D9DEDA] bg-white p-7">
                <p className="nv-eyebrow text-[#125D60]">Direct contact</p>
                <ul className="mt-4 space-y-3.5 text-[14.5px] text-[#202422]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#125D60]" />
                    <span>
                      {settings.address_line}, {settings.city}, {settings.state} –{" "}
                      {settings.postal_code}, {settings.country}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#125D60]" />
                    <a href={formatPhoneHref(settings.phone_primary)} className="hover:text-[#125D60]">
                      {settings.phone_primary}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#125D60]" />
                    <a href={formatPhoneHref(settings.phone_secondary)} className="hover:text-[#125D60]">
                      {settings.phone_secondary}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#125D60]" />
                    <a href={`mailto:${settings.email_official}`} className="hover:text-[#125D60]">
                      {settings.email_official}
                    </a>
                  </li>
                  <li className="pt-2">
                    <a
                      href={`https://wa.me/${settings.phone_primary.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello Natural Vastu, I would like to book a Vastu consultation.")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#125D60] underline underline-offset-4 hover:text-[#173C3B]"
                    >
                      <span>Message on WhatsApp</span>
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
