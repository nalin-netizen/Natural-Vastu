import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings } from "@/data/static-site";
import { formatPhoneHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Natural Vastu | Ashok Nagar, Kanpur",
  description:
    "Reach Natural Vastu at 110/14, 80 Feet Road, Ashok Nagar, Kanpur, Uttar Pradesh – 208012 or call +91 7388733717 / +91 6394727197.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const settings = getWebsiteSettings();
  const fullAddress = `${settings.address_line}, ${settings.city}, ${settings.state} ${settings.postal_code}, ${settings.country}`;
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
  const whatsappDigits = settings.phone_primary.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent("Hello Natural Vastu, I would like to enquire about a Vastu consultation.")}`;

  return (
    <>
      <InternalHero
        eyebrow="Contact us"
        title="Connect with Natural Vastu."
        description="Reach our consultancy office in Ashok Nagar, Kanpur for residential, commercial, industrial, or product enquiries."
        breadcrumbs={[{ label: "Contact Us" }]}
        asideSlot={
          <div className="border border-[#D9DEDA] bg-white p-6">
            <p className="nv-eyebrow text-[#125D60]">Ashok Nagar, Kanpur</p>
            <p className="mt-2 text-[15px] font-medium text-[#202422]">
              {settings.address_line}
            </p>
            <p className="mt-1 text-[14px] text-[#626A65]">
              {settings.city}, {settings.state} – {settings.postal_code}
            </p>
          </div>
        }
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="nv-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <div className="border border-[#D9DEDA] bg-[#F8F7F4] p-8">
                <p className="nv-eyebrow text-[#125D60]">Consultancy office</p>
                <h2 className="nv-h3 mt-3 text-[#202422]">
                  {settings.company_name}
                </h2>

                <ul className="mt-6 space-y-5 text-[15px] text-[#202422]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#125D60]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Business Address</p>
                      <p className="mt-1 text-[#626A65]">
                        {settings.address_line}, {settings.city}, {settings.state} –{" "}
                        {settings.postal_code}, {settings.country}.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#125D60]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Phone Numbers</p>
                      <div className="mt-1 flex flex-col gap-1 text-[#626A65]">
                        <a href={formatPhoneHref(settings.phone_primary)} className="hover:text-[#125D60]">
                          {settings.phone_primary}
                        </a>
                        <a href={formatPhoneHref(settings.phone_secondary)} className="hover:text-[#125D60]">
                          {settings.phone_secondary}
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-[#125D60]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Official Email</p>
                      <a
                        href={`mailto:${settings.email_official}`}
                        className="mt-1 block text-[#626A65] hover:text-[#125D60]"
                      >
                        {settings.email_official}
                      </a>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#DDDCD4] pt-5 text-[14px] font-semibold">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#125D60] px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#173C3B]"
                  >
                    <span>WhatsApp Desk</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {settings.facebook_url && (
                    <a
                      href={settings.facebook_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#125D60] hover:underline"
                    >
                      Facebook
                    </a>
                  )}
                  {settings.instagram_url && (
                    <a
                      href={settings.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#125D60] hover:underline"
                    >
                      Instagram
                    </a>
                  )}
                  {settings.twitter_url && (
                    <a
                      href={settings.twitter_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#125D60] hover:underline"
                    >
                      X (Twitter)
                    </a>
                  )}
                </div>
              </div>

              <div className="border border-[#D9DEDA] bg-white p-6">
                <p className="nv-eyebrow text-[#125D60]">Location map</p>
                <p className="mt-2 text-[14.5px] text-[#626A65]">
                  110/14, 80 Feet Road, Ashok Nagar, Kanpur, Uttar Pradesh – 208012
                </p>
                <div className="mt-4 overflow-hidden rounded-[4px] border border-[#D9DEDA]">
                  <iframe
                    title="Natural Vastu Ashok Nagar Kanpur Location Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=80.295%2C26.458%2C80.325%2C26.480&layer=mapnik&marker=26.469%2C80.310"
                    className="h-56 w-full border-0"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#125D60] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/book-consultation"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#202422] hover:text-[#125D60]"
                  >
                    <span>Book a consultation</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
