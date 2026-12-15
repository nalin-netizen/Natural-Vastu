import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { RouteProgress } from "@/components/ui/RouteProgress";
import { getWebsiteSettings, listServices } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, services] = await Promise.all([
    getWebsiteSettings(),
    listServices(false),
  ]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.company_name,
    description: settings.default_seo_description,
    url: siteUrl,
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
    sameAs: [
      settings.facebook_url,
      settings.instagram_url,
      settings.twitter_url,
    ].filter(Boolean),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={null}>
        <RouteProgress />
      </Suspense>
      <JsonLd data={orgSchema} />
      <SiteHeader settings={settings} services={services} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter settings={settings} services={services} />
    </div>
  );
}
