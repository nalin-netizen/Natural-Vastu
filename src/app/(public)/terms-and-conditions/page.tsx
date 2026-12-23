import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/LegalPage";
import { getWebsiteSettings } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions | Natural Vastu",
  description:
    "Terms governing consultation enquiries, Vastu product requests, learning programs and use of the Natural Vastu website.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  const settings = getWebsiteSettings();

  return (
    <LegalPage
      title="Terms and conditions"
      description={`Terms for using the ${settings.company_name} website and enquiry services.`}
      sections={[
        {
          heading: "1. Enquiry and scheduling",
          body: "Submitting a consultation, product, or course enquiry form creates an enquiry with a reference number. It does not automatically confirm an appointment slot or purchase order. Appointments, visit scopes, and fees are finalized directly with our consultancy team.",
        },
        {
          heading: "2. Intellectual property",
          body: `All brand assets, text, and original educational materials on this website belong to ${settings.company_name} and may not be reproduced commercially without prior written consent. Third-party photographs are credited on the disclaimer page.`,
        },
        {
          heading: "3. Jurisdiction",
          body: `These terms are governed by the laws of India, with jurisdiction in ${settings.city}, ${settings.state}.`,
        },
      ]}
    />
  );
}
