"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { navigation } from "@/components/layout/navigation";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { getWebsiteSettings, listServices } from "@/data/static-site";
import { contact } from "@/lib/contact";
import { cn } from "@/lib/utils";

const iconButton = "-mr-3 inline-flex size-12 items-center justify-center lg:hidden";

export function SiteHeader() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const settings = getWebsiteSettings();
  const services = listServices();

  useEffect(() => {
    menuRef.current?.close();
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => menuRef.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isCurrent = (item: (typeof navigation)[number]) =>
    item.href === "/"
      ? pathname === "/"
      : [item.href, ...(item.also ?? [])].some((href) => pathname.startsWith(href));

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 140);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-200",
        scrolled
          ? "border-line bg-white/97 backdrop-blur-md"
          : "border-line/80 bg-white"
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-19">
        <Logo className="h-11 max-w-[130px] lg:h-12 lg:max-w-[160px]" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-8">
            {navigation.map((item) => {
              const active = isCurrent(item);
              if (item.hasServicesDropdown) {
                return (
                  <li
                    key={item.href}
                    className="relative"
                    onMouseEnter={openMenu}
                    onMouseLeave={scheduleClose}
                  >
                    <div className="flex items-center gap-1">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-medium transition-colors hover:text-teal",
                          active && "border-teal text-teal"
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={dropdownOpen}
                        aria-label="Toggle Expertise submenu"
                        onClick={() => setDropdownOpen((v) => !v)}
                        className="inline-flex size-6 items-center justify-center rounded-base text-muted transition-colors hover:text-teal"
                      >
                        <ChevronDown
                          className={cn("size-3.5 transition-transform duration-200", dropdownOpen && "rotate-180")}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {dropdownOpen && (
                      <div
                        className="fade absolute top-full left-0 z-50 mt-0.5 w-80 border border-line bg-white p-2"
                        onMouseEnter={openMenu}
                        onMouseLeave={scheduleClose}
                      >
                        <div className="border-b border-line px-3 py-2">
                          <Link
                            href="/services"
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center justify-between text-xs font-semibold tracking-wider text-teal uppercase"
                          >
                            All Vastu Services
                            <ArrowRight className="size-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                        <ul className="py-1">
                          {services.map((service) => (
                            <li key={service.id}>
                              <Link
                                href={`/services/${service.slug}`}
                                onClick={() => setDropdownOpen(false)}
                                className="flex items-baseline gap-3 rounded-base px-3 py-2 text-sm transition-colors hover:bg-ivory hover:text-teal"
                              >
                                <span className="text-xs font-medium text-muted tabular-nums">
                                  {service.number_label}
                                </span>
                                <span className="font-medium">{service.title}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="border-t border-line pt-1">
                          <Link
                            href="/astrology"
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center justify-between rounded-base px-3 py-2 text-sm font-medium transition-colors hover:bg-ivory hover:text-teal"
                          >
                            Astrology Consultancy
                            <ArrowRight className="size-3.5 text-muted" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-medium transition-colors hover:text-teal",
                      active && "border-teal text-teal"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <LinkButton href="/book-consultation" className="hidden min-h-11 px-5 lg:inline-flex">
          Book a Consultation
        </LinkButton>

        <button
          type="button"
          className={iconButton}
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menuRef.current?.showModal()}
        >
          <Menu className="size-6 stroke-[1.75]" aria-hidden="true" />
        </button>
      </Container>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="fade m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ivory text-ink"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) menuRef.current?.close();
        }}
      >
        <Container className="flex h-16 items-center justify-between border-b border-line bg-white">
          <Logo className="h-11 max-w-[130px]" />
          <button
            type="button"
            className={iconButton}
            aria-label="Close menu"
            onClick={() => menuRef.current?.close()}
          >
            <X className="size-6 stroke-[1.75]" aria-hidden="true" />
          </button>
        </Container>
        <Container className="pt-4 pb-10">
          <nav aria-label="Mobile">
            <ul>
              {navigation.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item) ? "page" : undefined}
                    className={cn(
                      "flex min-h-14 items-center justify-between text-lg font-medium",
                      isCurrent(item) && "text-teal"
                    )}
                  >
                    {item.label}
                    <ArrowRight className="size-4 text-muted" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-6 border-b border-line pb-6">
            <p className="eyebrow text-muted">Consultations</p>
            <LinkButton href="/book-consultation" className="mt-4 w-full">
              Book a Consultation
            </LinkButton>
            <LinkButton href={contact.phoneHref} variant="secondary" className="mt-3 w-full">
              Call {contact.phones[0]?.label}
            </LinkButton>
          </div>

          <div className="mt-6 text-sm text-muted">
            <p className="font-semibold text-ink">Ashok Nagar, Kanpur</p>
            <p className="mt-1">{contact.address}</p>
            <p className="mt-2">{settings.email_official}</p>
          </div>
        </Container>
      </dialog>
    </header>
  );
}
