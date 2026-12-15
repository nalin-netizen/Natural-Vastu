"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { LogoLockup } from "@/components/brand/LogoLockup";
import { cn } from "@/lib/utils";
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
    { label: "About", href: "/about" },
    { label: "Expertise", href: "/services", hasDropdown: true },
    { label: "Products", href: "/products" },
    { label: "Learning", href: "/courses" },
    { label: "Insights", href: "/insights" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#D9DEDA] bg-white">
      <div className="nv-container flex h-[64px] items-center justify-between gap-4 lg:h-[76px] lg:gap-6">
        <div className="flex shrink-0 items-center">
          <LogoLockup
            companyName={settings.company_name}
            tagline={settings.company_tagline}
            logoUrl={
              settings.logo_transparent_url ||
              settings.logo_url ||
              "/images/natural-vastu-logo.png"
            }
            variant="light"
            showText={false}
          />
        </div>

        {/* Center Desktop Navigation */}
        <nav
          className="hidden items-center gap-5 lg:flex xl:gap-7"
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
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setServicesOpen(false);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={cn(
                      "relative inline-flex items-center gap-1 py-2 text-[14px] font-medium whitespace-nowrap transition-colors duration-200",
                      active
                        ? "text-[#125D60]"
                        : "text-[#1D211F] hover:text-[#125D60]"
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
                    <div className="absolute top-full left-0 z-50 w-76 pt-2">
                      <div className="rounded-[2px] border border-[#D9DEDA] bg-white p-1.5">
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="block border-b border-[#D9DEDA] px-3 py-2 text-[13px] font-medium text-[#125D60] hover:bg-[#F7F6F2]"
                        >
                          All Vastu services
                        </Link>
                        <ul className="divide-y divide-[#F7F6F2] py-1">
                          {services.map((svc) => (
                            <li key={svc.id}>
                              <Link
                                href={`/services/${svc.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="block px-3 py-2 text-[13.5px] text-[#1D211F] transition-colors hover:bg-[#F7F6F2] hover:text-[#125D60]"
                              >
                                {svc.title}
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
                  "relative py-2 text-[14px] font-medium whitespace-nowrap transition-colors duration-200",
                  active
                    ? "text-[#125D60]"
                    : "text-[#1D211F] hover:text-[#125D60]"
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

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-4">
          <Link
            href="/contact"
            className={cn(
              "hidden text-[14px] font-medium whitespace-nowrap transition-colors duration-200 lg:inline-flex",
              isActive("/contact")
                ? "text-[#125D60]"
                : "text-[#1D211F] hover:text-[#125D60]"
            )}
          >
            Contact
          </Link>

          <Link
            href="/book-consultation"
            className="group hidden h-[42px] items-center justify-center gap-1.5 rounded-[4px] bg-[#125D60] px-4.5 text-[13.5px] font-medium whitespace-nowrap text-white transition-colors duration-200 hover:bg-[#173C3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60] sm:inline-flex"
          >
            <span>Book a consultation</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#D9DEDA] text-[#1D211F] transition-colors hover:border-[#125D60] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D9DEDA] bg-white lg:hidden">
          <nav className="nv-container flex flex-col divide-y divide-[#D9DEDA] py-2" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <div key={item.href} className="py-1">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block py-2.5 text-[15px] font-medium",
                    isActive(item.href) ? "text-[#125D60]" : "text-[#1D211F]"
                  )}
                >
                  {item.label}
                </Link>
                {item.hasDropdown && (
                  <div className="mb-2 flex flex-col gap-1 border-l border-[#D9DEDA] pl-4">
                    {services.map((svc) => (
                      <Link
                        key={svc.id}
                        href={`/services/${svc.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="py-1 text-[13.5px] text-[#626A65] hover:text-[#125D60]"
                      >
                        {svc.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="py-1">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block py-2.5 text-[15px] font-medium",
                  isActive("/contact") ? "text-[#125D60]" : "text-[#1D211F]"
                )}
              >
                Contact
              </Link>
            </div>
            <div className="pt-4 pb-3">
              <Link
                href="/book-consultation"
                onClick={() => setMobileOpen(false)}
                className="nv-btn-primary w-full"
              >
                <span>Book a consultation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
