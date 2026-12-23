import type { Metadata } from "next";
import { ConsultationBookingForm } from "@/components/forms/ConsultationBookingForm";
import { CompactHero } from "@/components/heroes/CompactHero";
import { LinkButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Layout";
import { getWebsiteSettings, listServices } from "@/data/static-site";
import { contact, whatsappHref } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Book a Vastu Consultation in Kanpur | Natural Vastu",
  description:
    "Request a residential, commercial, industrial or plot Vastu consultation or Astrology session with Ajay Gaurh at Natural Vastu, Kanpur.",
  path: "/book-consultation",
  image: "/images/service-vastu-visit.jpg",
  imageAlt: "Book a Vastu consultation with Natural Vastu",
});

const nextSteps = [
  {
    title: "Enquiry review",
    detail: "We review your property category, city and requirement notes.",
  },
  {
    title: "Scope and charges",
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
        title="Book a consultation"
        description="Share details about your home, office, factory or plot. Charges and dates are confirmed personally after reviewing your scope."
        breadcrumbs={[{ label: "Book a consultation" }]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="rounded-base bg-ivory p-5 md:p-8 lg:p-10">
              <ConsultationBookingForm services={services.map((service) => service.title)} />
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:pt-10">
              <h2 className="type-item">What happens after you submit</h2>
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
