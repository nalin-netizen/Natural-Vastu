import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { AnalyticsTracker } from "@/components/analytics/AnalyticsTracker";
import { BrandLoader } from "@/components/loading/BrandLoader";
import { RouteProgress } from "@/components/loading/RouteProgress";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { toAbsoluteAssetUrl, toCanonicalUrl } from "@/lib/seo/canonical";
import { SEO_CONFIG } from "@/lib/seo/config";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(SEO_CONFIG.siteUrl),
    title: {
      default: SEO_CONFIG.defaultTitle,
      template: `%s | ${SEO_CONFIG.siteName}`,
    },
    description: SEO_CONFIG.defaultDescription,
    icons: {
      icon: "/images/r/icon.png",
    },
    openGraph: {
      type: "website",
      locale: SEO_CONFIG.locale,
      siteName: SEO_CONFIG.siteName,
      url: toCanonicalUrl("/"),
      title: SEO_CONFIG.defaultTitle,
      description: SEO_CONFIG.defaultDescription,
      images: [
        {
          url: toAbsoluteAssetUrl(SEO_CONFIG.defaultOgImage),
          alt: `${SEO_CONFIG.siteName} | Vastu & Astrology Consultancy in Kanpur`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SEO_CONFIG.defaultTitle,
      description: SEO_CONFIG.defaultDescription,
      images: [toAbsoluteAssetUrl(SEO_CONFIG.defaultOgImage)],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // BrandLoader sets a data attribute on <html> before React starts.
    <html lang="en-IN" className={dmSans.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-ivory text-ink antialiased">
        <BrandLoader />
        <RouteProgress />
        <GoogleAnalytics />
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
