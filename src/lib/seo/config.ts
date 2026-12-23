import { WEBSITE_SETTINGS } from "@/data/static-site";
import { SITE_URL } from "@/lib/site";

const baseUrl = SITE_URL;

export const SEO_CONFIG = {
  siteUrl: baseUrl,
  siteName: WEBSITE_SETTINGS.company_name,
  locale: "en_IN",
  defaultTitle: "Vastu Consultant in Kanpur | Natural Vastu",
  defaultDescription:
    "Explore personalized residential, commercial and industrial Vastu consultancy with Natural Vastu in Kanpur. Connect with Ajay Gaurh for expert guidance.",
  defaultOgImage: "/images/vastu-directional-compass.jpg",
  ids: {
    organization: `${baseUrl}/#organization`,
    website: `${baseUrl}/#website`,
    founder: `${baseUrl}/about/ajay-gaurh/#person`,
  },
  business: {
    name: WEBSITE_SETTINGS.company_name,
    legalName: WEBSITE_SETTINGS.company_name,
    founderName: WEBSITE_SETTINGS.founder_name,
    founderQualification: WEBSITE_SETTINGS.founder_qualification,
    founderProfession: WEBSITE_SETTINGS.founder_profession,
    journeyStartYear: WEBSITE_SETTINGS.journey_start_year,
    experienceYears: WEBSITE_SETTINGS.experience_years_label,
    addressLine: WEBSITE_SETTINGS.address_line,
    city: WEBSITE_SETTINGS.city,
    state: WEBSITE_SETTINGS.state,
    postalCode: WEBSITE_SETTINGS.postal_code,
    country: "IN",
    phones: [WEBSITE_SETTINGS.phone_primary, WEBSITE_SETTINGS.phone_secondary],
    email: WEBSITE_SETTINGS.email_official,
    logoUrl: `${baseUrl}${WEBSITE_SETTINGS.logo_url}`,
    founderPhotoUrl: WEBSITE_SETTINGS.founder_photo_url
      ? `${baseUrl}${WEBSITE_SETTINGS.founder_photo_url}`
      : undefined,
    social: [
      WEBSITE_SETTINGS.facebook_url,
      WEBSITE_SETTINGS.instagram_url,
      WEBSITE_SETTINGS.twitter_url,
    ].filter(Boolean),
  },
} as const;
