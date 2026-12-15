import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { LogoLockup } from "@/components/brand/LogoLockup";
import { formatPhoneHref } from "@/lib/utils";
import type { ServiceRecord, WebsiteSettings } from "@/types/database";

interface SiteFooterProps {
  settings: WebsiteSettings;
  services: ServiceRecord[];
}

export function SiteFooter({ settings, services }: SiteFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#123B3C] text-white">
      <div className="nv-container py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <LogoLockup
              companyName={settings.company_name}
              tagline={settings.company_tagline}
              logoUrl={settings.logo_transparent_url || settings.logo_url || "/images/natural-vastu-logo.png"}
              variant="dark"
            />
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-[#D5E0DF]">
              Personalized Vastu consultancy for residential, commercial, and
              industrial spaces, combining traditional knowledge with practical
              guidance.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-[13px] font-semibold text-[#C9D8D6]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link href="/" className="text-[#E9EFEF] hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#E9EFEF] hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/about/ajay-gaurh" className="text-[#E9EFEF] hover:text-white">
                  Ajay Gaurh
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-[#E9EFEF] hover:text-white">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/book-consultation" className="text-[#E9EFEF] hover:text-white">
                  Book Consultation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#E9EFEF] hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h2 className="text-[13px] font-semibold text-[#C9D8D6]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {services.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-[#E9EFEF] hover:text-white"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learning & Legal */}
          <div className="lg:col-span-2">
            <h2 className="text-[13px] font-semibold text-[#C9D8D6]">
              Resources
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link href="/courses" className="text-[#E9EFEF] hover:text-white">
                  Learning
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-[#E9EFEF] hover:text-white">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-[#E9EFEF] hover:text-white">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-[#E9EFEF] hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="text-[#E9EFEF] hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-[#E9EFEF] hover:text-white">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="min-w-0 lg:col-span-3">
            <h2 className="text-[13px] font-semibold text-[#C9D8D6]">
              Contact Details
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] text-[#E9EFEF]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#9DB8B8]" aria-hidden="true" />
                <span>
                  {settings.address_line}, {settings.city}, {settings.state} –{" "}
                  {settings.postal_code}.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#9DB8B8]" aria-hidden="true" />
                <a href={formatPhoneHref(settings.phone_primary)} className="hover:text-white">
                  {settings.phone_primary}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#9DB8B8]" aria-hidden="true" />
                <a href={formatPhoneHref(settings.phone_secondary)} className="hover:text-white">
                  {settings.phone_secondary}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#9DB8B8]" aria-hidden="true" />
                <a href={`mailto:${settings.email_official}`} className="break-all hover:text-white">
                  {settings.email_official}
                </a>
              </li>
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-[#C9D8D6]">
              {settings.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  Facebook
                </a>
              )}
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  Instagram
                </a>
              )}
              {settings.twitter_url && (
                <a
                  href={settings.twitter_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  Twitter
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-[13px] text-[#B7C9C8] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {settings.company_name}. All Rights Reserved.
          </p>
          <p>
            Led by {settings.founder_name} ({settings.founder_qualification})
          </p>
        </div>
      </div>
    </footer>
  );
}
