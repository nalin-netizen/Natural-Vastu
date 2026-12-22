import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { getWebsiteSettings } from "@/data/static-site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export function generateMetadata(): Metadata {
  const settings = getWebsiteSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.default_seo_title,
      template: `%s | ${settings.company_name}`,
    },
    description: settings.default_seo_description,
    icons: {
      icon: settings.favicon_url || "/images/natural-vastu-logo.png",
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
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen bg-[#F8F6F0] text-[#202622] antialiased">
        {children}
      </body>
    </html>
  );
}
