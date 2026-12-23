export interface RedirectRule {
  source: string;
  destination: string;
  statusCode: 301 | 302;
}

/**
 * Legacy and convenience path redirects configured for static hosting (`public/_redirects`).
 * Prevents duplicate indexable routes without introducing chains or loops.
 */
export const SEO_REDIRECTS: readonly RedirectRule[] = [
  { source: "/consultation", destination: "/book-consultation/", statusCode: 301 },
  { source: "/consultation/", destination: "/book-consultation/", statusCode: 301 },
  { source: "/learning", destination: "/courses/", statusCode: 301 },
  { source: "/learning/", destination: "/courses/", statusCode: 301 },
  { source: "/vastu-visit", destination: "/services/vastu-visit/", statusCode: 301 },
  { source: "/vastu-visit/", destination: "/services/vastu-visit/", statusCode: 301 },
];
