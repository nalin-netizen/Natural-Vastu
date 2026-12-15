import type { Metadata } from "next";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy | Natural Vastu",
  description:
    "How Natural Vastu collects, protects, and uses customer enquiry details and property documents.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const settings = await getWebsiteSettings();

  return (
    <>
      <InternalHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Natural Vastu handles your personal contact information and uploaded property floor plans or photographs."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="nv-container max-w-4xl space-y-8 text-[16px] leading-relaxed text-[#626A65]">
          <div>
            <h2 className="nv-h4 text-[#1D211F]">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit a consultation, product, course, or contact enquiry on{" "}
              {settings.company_name}, we collect the information you voluntarily provide,
              such as your full name, phone number, email address, city, property type,
              enquiry notes, and any floor plans or property photographs you upload.
            </p>
          </div>
          <div>
            <h2 className="nv-h4 text-[#1D211F]">2. Purpose of Use</h2>
            <p className="mt-2">
              Your details and property documents are used strictly to evaluate your
              enquiry, communicate with you regarding consultation scheduling or
              product/course requests, and maintain internal consultancy records. We do
              not sell or rent personal data or property layouts to third parties.
            </p>
          </div>
          <div>
            <h2 className="nv-h4 text-[#1D211F]">3. Document Confidentiality</h2>
            <p className="mt-2">
              Floor plans and property photographs uploaded via our booking form are
              stored in private access-controlled storage accessible only to authorized
              administrators of {settings.company_name}. Client testimonials, names, or
              property images are never published without explicit consent.
            </p>
          </div>
          <div>
            <h2 className="nv-h4 text-[#1D211F]">4. Contact &amp; Data Requests</h2>
            <p className="mt-2">
              To request correction or deletion of your enquiry information, contact us
              at {settings.email_official} or write to {settings.address_line},{" "}
              {settings.city}, {settings.state} – {settings.postal_code}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
