import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { getWebsiteSettings } from "@/data/static-site";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export function generateMetadata(): Metadata {
  const settings = getWebsiteSettings();

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: settings.default_seo_title,
      template: `%s | ${settings.company_name}`,
    },
    description: settings.default_seo_description,
    icons: {
      icon: settings.favicon_url,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: settings.company_name,
      title: settings.default_seo_title,
      description: settings.default_seo_description,
      images: [
        {
          url: "/images/service-vastu-visit.jpg",
          alt: `${settings.company_name} | ${settings.company_tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.default_seo_title,
      description: settings.default_seo_description,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="min-h-screen bg-ivory text-ink antialiased">{children}</body>
    </html>
  );
}
