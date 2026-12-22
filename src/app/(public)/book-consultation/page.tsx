import type { Metadata } from "next";
import { ConsultationBookingForm } from "@/components/forms/ConsultationBookingForm";
import { CompactHero } from "@/components/heroes/CompactHero";
import { LinkButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Layout";
import { getWebsiteSettings, listServices } from "@/data/static-site";
import { contact, whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Book a consultation",
  description:
    "Request a residential, commercial, industrial or plot Vastu consultation with Ajay Gaurh at Natural Vastu, Kanpur.",
  alternates: { canonical: "/book-consultation" },
};

const nextSteps = [
  {
    title: "Enquiry review",
    detail: "We review your property category, city and requirement notes.",
  },
  {
    title: "Scope & charges discussion",
    detail: "We reach out by phone or email to confirm scope, charges and whether a site visit or layout review fits best.",
  },
  {
    title: "Confirmed scheduling",
    detail: "A consultation date and preparation checklist are finalised once both sides confirm.",
  },
];

export default function BookConsultationPage() {
  const settings = getWebsiteSettings();
  const services = listServices();

  return (
    <>
      <CompactHero
        eyebrow="Consultation Enquiry"
        title="Book a consultation"
        description="Share details about your home, office, factory or plot. Charges and dates are confirmed personally after reviewing your scope."
        breadcrumbs={[{ label: "Book a consultation" }]}
      />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="border border-line bg-ivory p-6 md:p-8">
              <ConsultationBookingForm
                services={[...services.map((service) => service.title), "Astrology Consultancy"]}
              />
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-line bg-white p-6">
              <p className="eyebrow text-teal">Next Steps</p>
              <h2 className="type-item mt-2">What happens after you submit</h2>
              <ol className="type-small mt-4 border-t border-line">
                {nextSteps.map((item, index) => (
                  <li key={item.title} className="border-b border-line py-4">
                    <p className="font-semibold text-ink">
                      <span className="mr-2 text-teal tabular-nums">0{index + 1}</span>
                      {item.title}
                    </p>
                    <p className="mt-1 text-muted">{item.detail}</p>
                  </li>
                ))}
              </ol>

              <h2 className="type-item mt-8">Prefer to speak directly?</h2>
              <div className="mt-4 flex flex-col gap-3">
                <LinkButton href={contact.phoneHref} variant="secondary">
                  Call {settings.phone_primary}
                </LinkButton>
                <LinkButton
                  href={whatsappHref(
                    "Hello Natural Vastu, I would like to book a Vastu consultation."
                  )}
                  variant="secondary"
                >
                  Message on WhatsApp
                </LinkButton>
              </div>
              <p className="type-caption mt-5 text-muted">
                Submitting this form initiates an enquiry; an appointment is finalised only after
                mutual confirmation.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
