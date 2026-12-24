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

const menuLink =
  "flex min-h-11 items-center gap-3 px-4 text-sm font-medium transition-colors hover:bg-ivory hover:text-teal";

export function SiteHeader() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDialogElement>(null);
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

  const isCurrent = (item: (typeof navigation)[number]) =>
    item.href === "/"
      ? pathname === "/"
      : [item.href, ...(item.also ?? [])].some((href) => pathname.startsWith(href));

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };

  const closeMenu = () => setDropdownOpen(false);

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 140);
  };

  return (
    <header className="sticky top-0 z-header border-b border-line bg-white">
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-19">
        <Logo className="h-13 lg:h-16" />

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
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) setDropdownOpen(false);
                    }}
                    onKeyDown={(event) => {
                      if (event.key !== "Escape" || !dropdownOpen) return;
                      setDropdownOpen(false);
                      event.currentTarget.querySelector("button")?.focus();
                    }}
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
                        aria-controls="services-menu"
                        aria-label="Show services"
                        onClick={() => setDropdownOpen((v) => !v)}
                        className="-mr-2 inline-flex h-11 w-7 items-center justify-center rounded-base text-muted transition-colors hover:text-teal"
                      >
                        <ChevronDown
                          className={cn("size-4 transition-transform", dropdownOpen && "rotate-180")}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {dropdownOpen && (
                      <div
                        id="services-menu"
                        className="fade absolute top-full -left-4 z-overlay w-72 rounded-base border border-line bg-white py-2 shadow-overlay"
                      >
                        <ul>
                          {services.map((service) => (
                            <li key={service.id}>
                              <Link href={`/services/${service.slug}`} onClick={closeMenu} className={menuLink}>
                                <span className="type-caption w-5 text-muted tabular-nums">
                                  {service.number_label}
                                </span>
                                {service.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <ul className="mt-2 border-t border-line pt-2">
                          <li>
                            <Link href="/expertise" onClick={closeMenu} className={menuLink}>
                              Our Expertise (11 Areas)
                            </Link>
                          </li>
                          <li>
                            <Link href="/astrology" onClick={closeMenu} className={menuLink}>
                              Astrology Consultancy
                            </Link>
                          </li>
                          <li>
                            <Link href="/services" onClick={closeMenu} className={menuLink}>
                              All services
                            </Link>
                          </li>
                        </ul>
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
        className="fade m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-ivory text-ink"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) menuRef.current?.close();
        }}
      >
        <Container className="flex h-16 items-center justify-between border-b border-line bg-white">
          <Logo className="h-13" />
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
            <LinkButton href="/book-consultation" className="w-full">
              Book a Consultation
            </LinkButton>
            <LinkButton href={contact.phoneHref} variant="secondary" className="mt-3 w-full">
              Call {contact.phones[0]?.label}
            </LinkButton>
          </div>

          <div className="mt-6 text-sm text-muted">
            <p className="max-w-[34ch]">{contact.address}</p>
            <a
              href={contact.emailHref}
              className="mt-2 inline-flex min-h-11 items-center underline decoration-field underline-offset-4"
            >
              {settings.email_official}
            </a>
          </div>
        </Container>
      </dialog>
    </header>
  );
}
