import type { Metadata } from "next";
import Link from "next/link";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { CompactHero } from "@/components/heroes/CompactHero";
import { Accordion } from "@/components/ui/Accordion";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Layout";
import { getWebsiteSettings } from "@/data/static-site";
import { contact, whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact us in Ashok Nagar, Kanpur",
  description:
    "Call, message or visit Natural Vastu at 110/14, 80 Feet Road, Ashok Nagar, Kanpur, Uttar Pradesh 208012.",
  alternates: { canonical: "/contact" },
};

const linkClass = "inline-flex min-h-8 items-center underline-offset-4 hover:text-teal hover:underline";

const contactFaqs = [
  {
    id: "contact-remote",
    title: "Can we discuss a property outside Kanpur?",
    content:
      "Yes. While on-site visits are conducted in Kanpur and across Uttar Pradesh and other regions by arrangement, scaled floor plans and compass bearings can also be reviewed remotely.",
  },
  {
    id: "contact-visit",
    title: "Should we call before visiting the Ashok Nagar office?",
    content:
      "Yes, calling or messaging beforehand lets Ajay Gaurh set aside dedicated consultation time so your floor plans or birth chart questions receive proper attention.",
  },
];

export default function ContactPage() {
  const settings = getWebsiteSettings();

  return (
    <>
      <CompactHero
        eyebrow="Kanpur Office"
        title="Let's begin with a conversation."
        description="Call or message for a direct answer, or send your question below."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <Section tone="white" className="border-b border-line">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-3 text-teal">Direct Channels</p>
            <dl className="border-t border-line">
              <div className="border-b border-line py-5">
                <dt className="type-small text-muted">Phone</dt>
                {contact.phones.map((phone) => (
                  <dd key={phone.href} className="type-item mt-1 font-semibold">
                    <a href={phone.href} className={linkClass}>
                      {phone.label}
                    </a>
                  </dd>
                ))}
              </div>
              <div className="border-b border-line py-5">
                <dt className="type-small text-muted">Email</dt>
                <dd className="mt-1 font-semibold">
                  <a href={contact.emailHref} className={linkClass}>
                    {settings.email_official}
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className="type-small text-muted">Office address</dt>
                <dd className="mt-1">
                  <p className="max-w-[30ch] font-semibold text-ink">{contact.address}</p>
                  <TextLink href={contact.mapHref} className="mt-3">
                    Open in Google Maps
                  </TextLink>
                </dd>
              </div>
            </dl>
            <LinkButton
              href={whatsappHref(
                "Hello Natural Vastu, I would like to enquire about a Vastu consultation."
              )}
              variant="secondary"
              className="mt-6 w-full"
            >
              Message on WhatsApp
            </LinkButton>
          </div>

          <div className="lg:col-span-8">
            <div className="border border-line bg-ivory p-6 md:p-8">
              <p className="eyebrow text-teal">Enquiry Form</p>
              <h2 className="type-sub mt-2">Send a message</h2>
              <p className="type-small mt-2 mb-7 text-muted">
                Ready to arrange an assessment? Use the{" "}
                <Link
                  href="/book-consultation"
                  className="font-semibold text-teal underline underline-offset-4"
                >
                  consultation booking form
                </Link>
                .
              </p>
              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="stone">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading title="Contact questions" />
          </div>
          <div className="lg:col-span-8">
            <Accordion name="contact-faqs" items={contactFaqs} />
          </div>
        </div>
      </Section>
    </>
  );
}
