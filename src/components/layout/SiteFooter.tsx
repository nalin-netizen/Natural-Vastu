import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { LogoLockup } from "@/components/brand/LogoLockup";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import { formatPhoneHref } from "@/lib/utils";
import type { ServiceRecord, WebsiteSettings } from "@/types/database";

interface SiteFooterProps {
  settings: WebsiteSettings;
  services: ServiceRecord[];
}

export function SiteFooter({ settings, services }: SiteFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#A68A55]/45 bg-[#173C3B] text-white">
      <div className="nv-container">
        <div className="grid grid-cols-1 divide-y divide-white/18 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Brand */}
          <div className="py-10 md:pr-6 lg:col-span-4 lg:py-12">
            <LogoLockup
              companyName={settings.company_name}
              tagline={settings.company_tagline}
              logoUrl={
                settings.logo_transparent_url ||
                settings.logo_url ||
                "/images/natural-vastu-logo.png"
              }
              variant="dark"
            />
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-[#D7E4E1]">
              Personalized Vastu Shastra &amp; Vedic Astrology consultancy for homes,
              workplaces, industrial premises, and students.
            </p>
            <p className="mt-2.5 text-[12.5px] text-[#B6C7C2]">
              {settings.city}, {settings.state} · Practising Since {settings.journey_start_year}
            </p>
          </div>

          {/* Main Navigation */}
          <div className="py-8 md:px-6 lg:col-span-2 lg:py-12">
            <h2 className="text-[12px] font-semibold tracking-wider text-[#A9D5D6] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link href="/" className="text-[#E9EFEF] underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#E9EFEF] underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/about/ajay-gaurh" className="text-[#E9EFEF] underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
                  Founder
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-[#E9EFEF] underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-[#E9EFEF] underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
                  Learning
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-[#E9EFEF] underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#E9EFEF] underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Vastu & Astrology Services */}
          <div className="py-8 md:pr-6 md:pl-0 lg:col-span-3 lg:px-6 lg:py-12">
            <h2 className="text-[12px] font-semibold tracking-wider text-[#A9D5D6] uppercase">
              Vastu Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {services.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-[#E9EFEF] underline-offset-4 transition-colors duration-180 hover:text-white hover:underline"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="text-[#E9EFEF] underline-offset-4 transition-colors duration-180 hover:text-white hover:underline"
                >
                  Vastu Products
                </Link>
              </li>
              <li>
                <Link
                  href="/astrology"
                  className="text-[#E9EFEF] underline-offset-4 transition-colors duration-180 hover:text-white hover:underline"
                >
                  Astrology Consultancy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="py-8 md:pl-6 lg:col-span-3 lg:py-12">
            <h2 className="text-[12px] font-semibold tracking-wider text-[#A9D5D6] uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#E9EFEF]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A9D5D6]" aria-hidden="true" />
                <span>
                  {settings.address_line}, {settings.city}, {settings.state} ·{" "}
                  {settings.postal_code}.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#A9D5D6]" aria-hidden="true" />
                <a href={formatPhoneHref(settings.phone_primary)} className="transition-colors duration-180 hover:text-white">
                  {settings.phone_primary}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#A9D5D6]" aria-hidden="true" />
                <a href={formatPhoneHref(settings.phone_secondary)} className="transition-colors duration-180 hover:text-white">
                  {settings.phone_secondary}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#A9D5D6]" aria-hidden="true" />
                <a href={`mailto:${settings.email_official}`} className="break-all transition-colors duration-180 hover:text-white">
                  {settings.email_official}
                </a>
              </li>
            </ul>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-[#D7E4E1]">
              {settings.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors duration-180 hover:text-white hover:underline"
                >
                  Facebook
                </a>
              )}
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors duration-180 hover:text-white hover:underline"
                >
                  Instagram
                </a>
              )}
              {settings.twitter_url && (
                <a
                  href={settings.twitter_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors duration-180 hover:text-white hover:underline"
                >
                  Twitter
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/18 py-6 text-[13px] text-[#D7E4E1] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {settings.company_name}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <Link href="/faq" className="underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
              FAQs
            </Link>
            <Link href="/privacy-policy" className="underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
              Terms &amp; Conditions
            </Link>
            <Link href="/disclaimer" className="underline-offset-4 transition-colors duration-180 hover:text-white hover:underline">
              Disclaimer
            </Link>
            <span className="hidden text-white/30 sm:inline" aria-hidden="true">
              |
            </span>
            <BackToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
