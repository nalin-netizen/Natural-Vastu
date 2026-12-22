import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { navigation } from "@/components/layout/navigation";
import { Container } from "@/components/ui/Layout";
import { getWebsiteSettings, listServices } from "@/data/static-site";
import { contact } from "@/lib/contact";

const linkClass =
  "inline-flex min-h-8 items-center underline-offset-4 hover:text-teal hover:underline";

function LinkList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-3 text-sm text-muted">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const legal = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export function SiteFooter() {
  const settings = getWebsiteSettings();
  const services = [
    ...listServices().map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    { label: "Astrology Consultancy", href: "/astrology" },
  ];

  return (
    <footer className="border-t border-line bg-stone">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-12 lg:py-16">
        <div className="col-span-2 lg:col-span-4">
          <Logo className="h-14 max-w-[160px]" />
          <p className="mt-4 max-w-[34ch] text-sm text-muted">
            Vastu Shastra and Astrology consultancy in {settings.city}, guided by{" "}
            {settings.founder_name} since {settings.journey_start_year}.
          </p>
          <p className="mt-3 text-xs font-medium tracking-wider text-teal uppercase">
            Residential · Commercial · Industrial · Plot
          </p>
        </div>
        <div className="lg:col-span-2">
          <LinkList
            title="Explore"
            links={[
              ...navigation.slice(1),
              { label: "Case studies", href: "/case-studies" },
              { label: "FAQs", href: "/faq" },
            ]}
          />
        </div>
        <div className="lg:col-span-3">
          <LinkList title="Expertise" links={services} />
        </div>
        <div className="col-span-2 text-sm lg:col-span-3">
          <h2 className="font-semibold">Kanpur Practice</h2>
          <address className="mt-3 text-muted not-italic">
            <a
              href={contact.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block max-w-[30ch] leading-6 hover:text-teal"
            >
              {contact.address}
            </a>
            <ul className="mt-3">
              {contact.phones.map((phone) => (
                <li key={phone.href}>
                  <a href={phone.href} className={linkClass}>
                    {phone.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={contact.emailHref} className={linkClass}>
                  {settings.email_official}
                </a>
              </li>
            </ul>
          </address>
          <ul className="mt-3 flex flex-wrap gap-x-5 text-muted">
            {contact.social.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container>
        <div className="type-caption flex flex-col gap-2 border-t border-line py-5 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.company_name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5">
            {legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
