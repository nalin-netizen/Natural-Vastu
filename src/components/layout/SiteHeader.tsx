"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { LogoLockup } from "@/components/brand/LogoLockup";
import { cn, formatPhoneHref } from "@/lib/utils";
import type { ServiceRecord, WebsiteSettings } from "@/types/database";

interface SiteHeaderProps {
  settings: WebsiteSettings;
  services: ServiceRecord[];
}

export function SiteHeader({ settings, services }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services", hasDropdown: true },
    { label: "Products", href: "/products" },
    { label: "Learning", href: "/courses" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full overflow-x-clip bg-white">
      {/* Slim Utility Bar */}
      <div className="w-full bg-[#123B3C] text-white">
        <div className="nv-container flex min-h-[32px] items-center justify-between gap-3 py-1 text-[12px]">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 text-white/90">
            <MapPin className="h-3.5 w-3.5 shrink-0 stroke-[1.75]" aria-hidden="true" />
            <span className="truncate">
              {settings.city}, {settings.state}, {settings.country}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-4 text-white/90">
            <a
              href={formatPhoneHref(settings.phone_primary)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
              <span>{settings.phone_primary}</span>
            </a>

            <a
              href={formatPhoneHref(settings.phone_secondary)}
              className="hidden items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white md:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
              <span>{settings.phone_secondary}</span>
            </a>

            <a
              href={`mailto:${settings.email_official}`}
              className="hidden items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white lg:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
              <span>{settings.email_official}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-[#DDE2DF] bg-white">
        <div className="nv-container flex h-[74px] items-center justify-between gap-4 lg:h-[82px]">
          <div className="min-w-0 flex-1 xl:flex-none">
            <LogoLockup
              companyName={settings.company_name}
              tagline={settings.company_tagline}
              logoUrl={settings.logo_transparent_url || settings.logo_url || "/images/natural-vastu-logo.png"}
              variant="light"
            />
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-6 xl:flex xl:gap-7"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={cn(
                        "relative inline-flex items-center gap-1 py-2 text-[14.5px] font-medium whitespace-nowrap transition-colors duration-200",
                        active
                          ? "text-[#125D60]"
                          : "text-[#202422] hover:text-[#125D60]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          servicesOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                      {active && (
                        <span className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#125D60]" />
                      )}
                    </button>

                    {servicesOpen && (
                      <div className="absolute top-full left-0 z-50 w-80 pt-2">
                        <div className="rounded-[4px] border border-[#DDE2DF] bg-white p-2">
                          <Link
                            href="/services"
                            onClick={() => setServicesOpen(false)}
                            className="block border-b border-[#DDE2DF] px-3 py-2 text-[13.5px] font-semibold text-[#125D60] hover:bg-[#F5F4F0]"
                          >
                            All Vastu services
                          </Link>
                          <ul className="divide-y divide-[#F5F4F0] py-1">
                            {services.map((svc) => (
                              <li key={svc.id}>
                                <Link
                                  href={`/services/${svc.slug}`}
                                  onClick={() => setServicesOpen(false)}
                                  className="block px-3 py-2.5 transition-colors hover:bg-[#F5F4F0]"
                                >
                                  <span className="block text-[14px] font-medium text-[#202422]">
                                    {svc.title}
                                  </span>
                                  <span className="mt-0.5 line-clamp-1 block text-[12.5px] text-[#606762]">
                                    {svc.short_description}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-2 text-[14.5px] font-medium whitespace-nowrap transition-colors duration-200",
                    active
                      ? "text-[#125D60]"
                      : "text-[#202422] hover:text-[#125D60]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#125D60]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Primary Rectangular CTA + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/book-consultation"
              className="hidden items-center justify-center rounded-[4px] bg-[#125D60] px-5 py-2.5 text-[14px] font-medium whitespace-nowrap text-white transition-colors duration-200 hover:bg-[#123B3C] sm:inline-flex"
            >
              Book a consultation
            </Link>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#DDE2DF] text-[#202422] xl:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#DDE2DF] bg-white xl:hidden">
          <nav className="nv-container flex flex-col gap-1 py-4" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <div key={item.href} className="border-b border-[#F5F4F0] last:border-b-0">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block py-3 text-[15px] font-medium",
                    isActive(item.href) ? "text-[#125D60]" : "text-[#202422]"
                  )}
                >
                  {item.label}
                </Link>
                {item.hasDropdown && (
                  <div className="mb-2 flex flex-col gap-1 pl-4">
                    {services.map((svc) => (
                      <Link
                        key={svc.id}
                        href={`/services/${svc.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="py-1.5 text-[13.5px] text-[#606762] hover:text-[#125D60]"
                      >
                        {svc.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-4 pb-2">
              <Link
                href="/book-consultation"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-[4px] bg-[#125D60] px-5 py-3 text-[14.5px] font-medium text-white hover:bg-[#123B3C]"
              >
                Book a consultation
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
