import type { Metadata } from "next";
import { toAbsoluteAssetUrl, toCanonicalUrl } from "@/lib/seo/canonical";
import { SEO_CONFIG } from "@/lib/seo/config";

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string | null;
  modifiedTime?: string | null;
  authors?: string[];
  noIndex?: boolean;
  /** Keep absolute title verbatim without appending brand suffix again. */
  absoluteTitle?: boolean;
}

/**
 * Centralized metadata builder ensuring canonical trailing-slash parity,
 * complete Open Graph / Twitter cards, and duplicate-brand suffix prevention.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image = SEO_CONFIG.defaultOgImage,
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  noIndex = false,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const canonicalUrl = toCanonicalUrl(path);
  const ogImageUrl = toAbsoluteAssetUrl(image);
  const cleanTitle = title.trim();
  const hasBrand = cleanTitle.toLowerCase().includes(SEO_CONFIG.siteName.toLowerCase());
  const fullTitle =
    absoluteTitle || hasBrand ? cleanTitle : `${cleanTitle} | ${SEO_CONFIG.siteName}`;

  return {
    title: hasBrand || absoluteTitle ? { absolute: fullTitle } : cleanTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type,
      locale: SEO_CONFIG.locale,
      siteName: SEO_CONFIG.siteName,
      url: canonicalUrl,
      title: fullTitle,
      description,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      ...(type === "article" && authors?.length ? { authors } : {}),
      images: [
        {
          url: ogImageUrl,
          alt: imageAlt ?? fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
  };
}
