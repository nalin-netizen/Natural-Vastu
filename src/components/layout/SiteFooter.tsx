import Link from "next/link";
import { DirectionalLines } from "@/components/illustrations/DirectionalLines";
import { Logo } from "@/components/layout/Logo";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { getWebsiteSettings, listServices } from "@/data/static-site";
import { contact } from "@/lib/contact";

const linkClass =
  "inline-flex min-h-8 items-center py-1 leading-snug underline-offset-4 transition-colors hover:text-teal hover:underline";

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

const explore = [
  { label: "About", href: "/about" },
  { label: "Ajay Gaurh", href: "/about/ajay-gaurh" },
  { label: "Learning", href: "/courses" },
  { label: "Insights", href: "/insights" },
  { label: "Case studies", href: "/case-studies" },
  { label: "FAQs", href: "/faq" },
];

const legal = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export function SiteFooter() {
  const settings = getWebsiteSettings();
  const services = [
    ...listServices().map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    { label: "Our Expertise (11 Areas)", href: "/expertise" },
    { label: "Astrology Consultancy", href: "/astrology" },
  ];

  return (
    <footer data-tone="sand" className="relative overflow-hidden bg-sand">
      <DirectionalLines className="absolute -bottom-72 -left-56 w-[36rem] text-brass/25 max-lg:hidden" />
      <Container className="relative grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-8 lg:grid-cols-12 lg:py-16">
        <div className="col-span-2 md:col-span-8 lg:col-span-4">
          <Logo className="h-20" />
          <p className="mt-5 max-w-[34ch] text-sm text-muted">
            Vastu Shastra and Astrology consultancy in {settings.city}, guided by{" "}
            {settings.founder_name}.
          </p>
        </div>
        <div className="md:col-span-3 lg:col-span-3">
          <LinkList title="Vastu Services" links={services} />
        </div>
        <div className="md:col-span-2">
          <LinkList title="Natural Vastu" links={explore} />
        </div>
        <div className="col-span-2 text-sm md:col-span-3">
          <h2 className="font-semibold">Contact</h2>
          <address className="mt-3 text-muted not-italic">
            <a
              href={contact.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="block max-w-[30ch] leading-6 transition-colors hover:text-teal"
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
          <TextLink href="/book-consultation" className="mt-4">
            Book a Consultation
          </TextLink>
        </div>
      </Container>
      <Container className="relative">
        <div className="type-caption flex flex-col gap-2 border-t border-line py-5 text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.company_name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5">
            {contact.social.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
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
