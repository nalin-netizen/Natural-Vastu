import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { getWebsiteSettings } from "@/data/static-site";
import { contact } from "@/lib/contact";
import { SITE_URL } from "@/lib/site";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = getWebsiteSettings();

  const organization = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.company_name,
    description: settings.default_seo_description,
    url: SITE_URL,
    telephone: [settings.phone_primary, settings.phone_secondary],
    email: settings.email_official,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address_line,
      addressLocality: settings.city,
      addressRegion: settings.state,
      postalCode: settings.postal_code,
      addressCountry: "IN",
    },
    founder: {
      "@type": "Person",
      name: settings.founder_name,
      jobTitle: settings.founder_profession,
    },
    sameAs: contact.social.map((item) => item.href),
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main-content"
        className="sr-only z-50 bg-teal px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <JsonLd data={organization} />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
