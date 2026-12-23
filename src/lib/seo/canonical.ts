import { SITE_URL } from "@/lib/site";

/**
 * Normalizes internal routes to match `trailingSlash: true` in next.config.ts.
 * Strips query parameters and hashes so canonicals never preserve filter/tracking noise.
 */
export function normalizeRoutePath(pathOrUrl: string): string {
  const withoutOrigin = pathOrUrl.startsWith(SITE_URL)
    ? pathOrUrl.slice(SITE_URL.length)
    : pathOrUrl;
  const clean = withoutOrigin.split(/[?#]/)[0] || "/";
  if (clean === "/") return "/";
  const withLeading = clean.startsWith("/") ? clean : `/${clean}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export function toCanonicalUrl(path: string): string {
  const normalized = normalizeRoutePath(path);
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function toAbsoluteAssetUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const withLeading = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${SITE_URL}${withLeading}`;
}
