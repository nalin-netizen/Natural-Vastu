import type { Metadata } from "next";
import { InternalHero } from "@/components/shared/InternalHero";
import { getWebsiteSettings } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Consultancy Disclaimer | Natural Vastu",
  description:
    "Important disclaimer explaining Vastu Shastra and Astrology as traditional practices without guaranteed outcomes.",
  alternates: { canonical: "/disclaimer" },
};

export default async function DisclaimerPage() {
  const settings = await getWebsiteSettings();

  return (
    <>
      <InternalHero
        eyebrow="Legal & Content Integrity"
        title="Consultancy Disclaimer"
        description="Transparency regarding traditional Vastu and Astrology consultancy practices."
        breadcrumbs={[{ label: "Disclaimer" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="nv-container max-w-4xl space-y-8 text-[16px] leading-relaxed text-[#606762]">
          <div>
            <h2 className="nv-h4 text-[#202422]">1. Traditional Knowledge &amp; Guidance</h2>
            <p className="mt-2">
              Vastu Shastra and Vedic Astrology consultations offered by{" "}
              {settings.company_name} and {settings.founder_name} are rooted in
              traditional Indian knowledge systems and practical spatial observation.
              They are advisory in nature and are not presented as scientifically
              established medical, psychological, financial, or engineering treatments.
            </p>
          </div>
          <div>
            <h2 className="nv-h4 text-[#202422]">2. No Guaranteed Outcomes</h2>
            <p className="mt-2">
              {settings.company_name} does not make guarantees or promises regarding
              health, financial returns, career progression, relationships, or business
              results. Any remedies, layout suggestions, or Vastu products are
              recommended solely as traditional consultancy guidance.
            </p>
          </div>
          <div>
            <h2 className="nv-h4 text-[#202422]">3. Architectural &amp; Structural Safety</h2>
            <p className="mt-2">
              Consultations do not replace licensed structural engineers, civil
              architects, municipal building regulations, or legal due diligence. Clients
              must consult qualified structural professionals before undertaking any
              physical building alterations.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
