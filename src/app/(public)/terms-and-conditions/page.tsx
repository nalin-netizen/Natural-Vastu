import type { Metadata } from "next";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions | Natural Vastu",
  description:
    "Terms governing consultation enquiries, product enquiries, learning programs, and use of the Natural Vastu website.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default async function TermsPage() {
  const settings = await getWebsiteSettings();

  return (
    <>
      <InternalHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Terms governing use of the ${settings.company_name} website and consultancy enquiry services.`}
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="nv-container max-w-4xl space-y-8 text-[16px] leading-relaxed text-[#606762]">
          <div>
            <h2 className="nv-h4 text-[#202422]">1. Enquiry &amp; Scheduling</h2>
            <p className="mt-2">
              Submitting a consultation, product, or course enquiry form creates an
              enquiry record with a reference number. It does not automatically confirm
              an appointment slot or purchase order. Appointments, visit scopes, and
              fees are finalized directly with our consultancy team.
            </p>
          </div>
          <div>
            <h2 className="nv-h4 text-[#202422]">2. Intellectual Property</h2>
            <p className="mt-2">
              All brand assets, text, and original educational materials on this website
              belong to {settings.company_name} and may not be reproduced commercially
              without prior written consent.
            </p>
          </div>
          <div>
            <h2 className="nv-h4 text-[#202422]">3. Jurisdiction</h2>
            <p className="mt-2">
              These terms are governed by the laws of India, with jurisdiction in{" "}
              {settings.city}, {settings.state}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
