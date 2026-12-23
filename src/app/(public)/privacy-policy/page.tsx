import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/LegalPage";
import { getWebsiteSettings } from "@/data/static-site";
import { contact } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Natural Vastu",
  description:
    "How Natural Vastu collects, protects and uses consultation enquiry details, floor plans and property photographs.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const settings = getWebsiteSettings();

  return (
    <LegalPage
      title="Privacy policy"
      description="How we handle your contact details and any property documents you share with us."
      sections={[
        {
          heading: "1. Information we collect",
          body: `When you send ${settings.company_name} a consultation, product, course, or contact enquiry, we receive the information you voluntarily provide, such as your full name, phone number, email address, city, property type, enquiry notes, and any floor plans or property photographs you choose to share by email or WhatsApp.`,
        },
        {
          heading: "2. Purpose of use",
          body: "Your details and property documents are used strictly to evaluate your enquiry, communicate with you regarding consultation scheduling or product and course requests, and maintain internal consultancy records. We do not sell or rent personal data or property layouts to third parties.",
        },
        {
          heading: "3. Document confidentiality",
          body: `Floor plans and property photographs are used only by ${settings.company_name} for your enquiry. Client testimonials, names, or property images are never published without explicit consent.`,
        },
        {
          heading: "4. Contact and data requests",
          body: (
            <>
              To request correction or deletion of your enquiry information, contact us at{" "}
              <a href={contact.emailHref} className="text-teal underline underline-offset-4">
                {settings.email_official}
              </a>{" "}
              or write to {contact.address}.
            </>
          ),
        },
      ]}
    />
  );
}
