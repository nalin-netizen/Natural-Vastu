"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY >= 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      const firstLink = drawerRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      firstLink?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const toggleBtn = menuButtonRef.current;

        if (e.shiftKey) {
          if (document.activeElement === first && toggleBtn) {
            e.preventDefault();
            toggleBtn.focus();
          } else if (document.activeElement === toggleBtn && last) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last && toggleBtn) {
            e.preventDefault();
            toggleBtn.focus();
          } else if (document.activeElement === toggleBtn && first) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Vastu Services", href: "/services", hasDropdown: true },
    { label: "Products", href: "/products" },
    { label: "Learning", href: "/courses" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/services") {
      return pathname.startsWith("/services") || pathname.startsWith("/astrology");
    }
    return pathname.startsWith(href);
  };

  const logoSrc =
    settings.logo_transparent_url ||
    settings.logo_url ||
    "/images/natural-vastu-logo.png";

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled
          ? "border-[#DDDCD4] bg-[#F8F6F0]/97 backdrop-blur-[10px]"
          : "border-[#DDDCD4]/85 bg-white"
      )}
    >
      <div className="nv-container flex h-[64px] items-center justify-between gap-4 lg:h-[76px] lg:gap-6">
        {/* Original transparent logo directly on clean light surface — no duplicate text */}
        <Link
          href="/"
          aria-label={`${settings.company_name} Home`}
          className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]"
        >
          <div className="relative aspect-[1328/916] h-[44px] shrink-0 md:h-[48px] lg:h-[52px]">
            <Image
              src={logoSrc}
              alt={`${settings.company_name} logo`}
              fill
              sizes="(max-width: 768px) 64px, (max-width: 1024px) 70px, 76px"
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <nav
          className="hidden items-center gap-5 lg:flex xl:gap-6"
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
                      "group relative inline-flex items-center gap-1 py-2 text-[14px] font-medium whitespace-nowrap transition-colors duration-180 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]",
                      active
                        ? "text-[#125D60]"
                        : "text-[#202622] hover:text-[#125D60]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        servicesOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[#125D60] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </button>

                  <div
                    className={cn(
                      "absolute top-full left-0 z-50 w-76 pt-2 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      servicesOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-1.5 opacity-0"
                    )}
                  >
                    <div className="border border-[#DDDCD4] bg-[#F8F6F0] p-1.5 shadow-[0_10px_28px_rgba(32,38,34,0.08)]">
                      <Link
                        href="/services"
                        tabIndex={servicesOpen ? 0 : -1}
                        onClick={() => setServicesOpen(false)}
                        className="block border-b border-[#DDDCD4] px-3 py-2 text-[13px] font-semibold text-[#125D60] transition-colors duration-150 hover:bg-white"
                      >
                        All Vastu Services
                      </Link>
                      <ul className="divide-y divide-[#DDDCD4]/60 py-1">
                        {services.map((svc) => (
                          <li key={svc.id}>
                            <Link
                              href={`/services/${svc.slug}`}
                              tabIndex={servicesOpen ? 0 : -1}
                              onClick={() => setServicesOpen(false)}
                              className="block px-3 py-2 text-[13.5px] font-medium text-[#202622] transition-colors duration-150 hover:bg-white hover:text-[#125D60]"
                            >
                              {svc.title}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href="/products"
                            tabIndex={servicesOpen ? 0 : -1}
                            onClick={() => setServicesOpen(false)}
                            className="block px-3 py-2 text-[13.5px] font-medium text-[#202622] transition-colors duration-150 hover:bg-white hover:text-[#125D60]"
                          >
                            Vastu Products
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/astrology"
                            tabIndex={servicesOpen ? 0 : -1}
                            onClick={() => setServicesOpen(false)}
                            className="block px-3 py-2 text-[13.5px] font-medium text-[#125D60] transition-colors duration-150 hover:bg-white"
                          >
                            Astrology Consultancy
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative py-2 text-[14px] font-medium whitespace-nowrap transition-colors duration-180 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#125D60]",
                  active
                    ? "text-[#125D60]"
                    : "text-[#202622] hover:text-[#125D60]"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[#125D60] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Primary CTA & Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/book-consultation"
            className="group hidden h-[44px] items-center justify-center gap-1.5 rounded-[3px] bg-[#125D60] px-4.5 text-[14px] font-semibold whitespace-nowrap text-white transition-colors duration-180 hover:bg-[#173C3B] active:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125D60] sm:inline-flex"
          >
            <span>Book Consultation</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
              aria-hidden="true"
            />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#DDDCD4] bg-white text-[#202622] transition-colors duration-150 hover:border-[#125D60] active:scale-[0.98] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden",
          mobileOpen
            ? "max-h-[calc(100svh-64px)] grid-rows-[1fr] overflow-y-auto border-t border-[#DDDCD4] bg-[#F8F6F0] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="overflow-hidden">
          <nav
            className="nv-container flex flex-col divide-y divide-[#DDDCD4] py-3"
            aria-label="Mobile Navigation"
          >
            {navItems.map((item) => (
              <div key={item.href} className="py-1">
                <Link
                  href={item.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex min-h-[44px] items-center py-2 text-[16px] font-medium transition-colors duration-150",
                    isActive(item.href) ? "text-[#125D60]" : "text-[#202622]"
                  )}
                >
                  {item.label}
                </Link>
                {item.hasDropdown && (
                  <div className="mb-2 flex flex-col gap-0.5 border-l border-[#DDDCD4] pl-4">
                    {services.map((svc) => (
                      <Link
                        key={svc.id}
                        href={`/services/${svc.slug}`}
                        tabIndex={mobileOpen ? 0 : -1}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[38px] items-center text-[14px] text-[#646B65] transition-colors duration-150 hover:text-[#125D60]"
                      >
                        {svc.title}
                      </Link>
                    ))}
                    <Link
                      href="/astrology"
                      tabIndex={mobileOpen ? 0 : -1}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[38px] items-center text-[14px] font-medium text-[#125D60] transition-colors duration-150"
                    >
                      Astrology Consultancy
                    </Link>
                  </div>
                )}
              </div>
            ))}

            <div className="space-y-2.5 py-4 text-[13.5px] text-[#646B65]">
              <p className="nv-eyebrow">Consultancy Desk</p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#125D60]" aria-hidden="true" />
                <span>
                  {settings.address_line}, {settings.city}, {settings.state} {settings.postal_code}
                </span>
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <a
                  href={formatPhoneHref(settings.phone_primary)}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="inline-flex items-center gap-1.5 font-medium text-[#202622]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#125D60]" aria-hidden="true" />
                  <span>{settings.phone_primary}</span>
                </a>
                <a
                  href={`mailto:${settings.email_official}`}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="inline-flex items-center gap-1.5 font-medium text-[#202622]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#125D60]" aria-hidden="true" />
                  <span>{settings.email_official}</span>
                </a>
              </div>
            </div>

            <div className="pt-4 pb-3">
              <Link
                href="/book-consultation"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="nv-btn-primary w-full"
              >
                <span>Book Consultation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
