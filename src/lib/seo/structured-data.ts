import { founderSpecializations } from "@/data/founder";
import { toAbsoluteAssetUrl, toCanonicalUrl } from "@/lib/seo/canonical";
import { SEO_CONFIG } from "@/lib/seo/config";
import type { ArticleRecord, CourseRecord, FaqRecord, ProductRecord, ServiceRecord } from "@/types/database";

/** Escapes `<` and line separators to prevent script-tag injection inside JSON-LD blocks. */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function organizationSchema() {
  const b = SEO_CONFIG.business;
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": SEO_CONFIG.ids.organization,
    name: b.name,
    url: `${SEO_CONFIG.siteUrl}/`,
    logo: b.logoUrl,
    image: toAbsoluteAssetUrl(SEO_CONFIG.defaultOgImage),
    description: SEO_CONFIG.defaultDescription,
    telephone: b.phones,
    email: b.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.addressLine,
      addressLocality: b.city,
      addressRegion: b.state,
      postalCode: b.postalCode,
      addressCountry: b.country,
    },
    areaServed: [
      { "@type": "City", name: "Kanpur" },
      { "@type": "State", name: "Uttar Pradesh" },
      { "@type": "Country", name: "India" },
    ],
    founder: { "@id": SEO_CONFIG.ids.founder },
    sameAs: b.social,
    knowsAbout: founderSpecializations,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SEO_CONFIG.ids.website,
    name: SEO_CONFIG.siteName,
    url: `${SEO_CONFIG.siteUrl}/`,
    inLanguage: "en-IN",
    publisher: { "@id": SEO_CONFIG.ids.organization },
  };
}

export function founderPersonSchema() {
  const b = SEO_CONFIG.business;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": SEO_CONFIG.ids.founder,
    name: b.founderName,
    jobTitle: b.founderProfession,
    description: `${b.founderQualification}. Studying and practising Vastu Shastra and Astrology since ${b.journeyStartYear}.`,
    url: toCanonicalUrl("/about/ajay-gaurh"),
    ...(b.founderPhotoUrl ? { image: b.founderPhotoUrl } : {}),
    worksFor: { "@id": SEO_CONFIG.ids.organization },
    knowsAbout: founderSpecializations,
    homeLocation: {
      "@type": "City",
      name: b.city,
    },
  };
}

export function aboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${toCanonicalUrl("/about")}#webpage`,
    url: toCanonicalUrl("/about"),
    name: "About Natural Vastu & Ajay Gaurh",
    mainEntity: { "@id": SEO_CONFIG.ids.founder },
    isPartOf: { "@id": SEO_CONFIG.ids.website },
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${toCanonicalUrl("/contact")}#webpage`,
    url: toCanonicalUrl("/contact"),
    name: "Contact Natural Vastu in Kanpur",
    mainEntity: { "@id": SEO_CONFIG.ids.organization },
    isPartOf: { "@id": SEO_CONFIG.ids.website },
  };
}

export function serviceSchema(service: ServiceRecord) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${toCanonicalUrl(`/services/${service.slug}`)}#service`,
    name: service.title,
    description: service.overview,
    url: toCanonicalUrl(`/services/${service.slug}`),
    image: toAbsoluteAssetUrl(service.image_url),
    serviceType: "Vastu Shastra Consultancy",
    provider: { "@id": SEO_CONFIG.ids.organization },
    areaServed: [
      { "@type": "City", name: "Kanpur" },
      { "@type": "Country", name: "India" },
    ],
  };
}

export function productSchema(product: ProductRecord) {
  const hasPrice = product.show_price && product.optional_price !== null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${toCanonicalUrl(`/products/${product.slug}`)}#product`,
    name: product.name,
    description: product.full_description,
    url: toCanonicalUrl(`/products/${product.slug}`),
    ...(product.image_url ? { image: toAbsoluteAssetUrl(product.image_url) } : {}),
    ...(product.category_name ? { category: product.category_name } : {}),
    brand: { "@type": "Brand", name: SEO_CONFIG.siteName },
    ...(hasPrice
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: product.optional_price,
            availability: "https://schema.org/InStock",
            url: toCanonicalUrl(`/products/${product.slug}`),
          },
        }
      : {}),
  };
}

export function courseSchema(course: CourseRecord, approvedFee?: string) {
  const numericFee = approvedFee ? Number(approvedFee.replace(/[^\d]/g, "")) : null;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${toCanonicalUrl(`/courses/${course.slug}`)}#course`,
    name: course.title,
    description: course.short_description,
    url: toCanonicalUrl(`/courses/${course.slug}`),
    image: toAbsoluteAssetUrl(course.image_url),
    provider: { "@id": SEO_CONFIG.ids.organization },
    instructor: { "@id": SEO_CONFIG.ids.founder },
    ...(numericFee && Number.isFinite(numericFee) && numericFee > 0
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: numericFee,
            category: "Educational Course",
          },
        }
      : {}),
  };
}

export function articleSchema(article: ArticleRecord) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${toCanonicalUrl(`/insights/${article.slug}`)}#article`,
    headline: article.title,
    description: article.excerpt,
    url: toCanonicalUrl(`/insights/${article.slug}`),
    image: toAbsoluteAssetUrl(article.cover_image_url),
    author: { "@id": SEO_CONFIG.ids.founder },
    publisher: { "@id": SEO_CONFIG.ids.organization },
    datePublished: article.published_at || article.created_at,
    dateModified: article.updated_at || article.published_at || article.created_at,
    inLanguage: "en-IN",
    mainEntityOfPage: toCanonicalUrl(`/insights/${article.slug}`),
  };
}

export type FaqSchemaInput =
  | Pick<FaqRecord, "question" | "answer">
  | { title: string; content: string };

export function faqPageSchema(faqs: readonly FaqSchemaInput[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${toCanonicalUrl(path)}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: "question" in item ? item.question : item.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: "answer" in item ? item.answer : item.content,
      },
    })),
  };
}
