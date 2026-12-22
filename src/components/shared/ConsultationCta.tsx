import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { contact } from "@/lib/contact";

export function ConsultationCta({
  eyebrow = "Personalized Guidance",
  heading = "A better understanding of your space begins with a conversation.",
  description = "Connect with Natural Vastu in Kanpur for on-site or layout-based residential, commercial and industrial consultancy.",
  href = "/book-consultation",
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
  href?: string;
}) {
  return (
    <section className="on-teal relative overflow-hidden bg-teal-deep py-14 text-white lg:py-20">
      {/* Subtle architectural compass grid motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        className="pointer-events-none absolute -right-12 -bottom-16 size-80 text-white/[0.06]"
        fill="none"
      >
        <circle cx="160" cy="160" r="136" stroke="currentColor" strokeWidth="1" />
        <circle cx="160" cy="160" r="88" stroke="currentColor" strokeWidth="1" />
        <path d="M160 12v296M12 160h296M56 56l208 208M264 56L56 264" stroke="currentColor" strokeWidth="1" />
      </svg>

      <Container className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow mb-3 text-on-teal">{eyebrow}</p>
          <h2 className="type-section max-w-[22ch]">{heading}</h2>
          <p className="mt-3 max-w-[54ch] text-on-teal">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
          <LinkButton href={href} variant="inverse">
            Book Your Consultation
          </LinkButton>
          <LinkButton href={contact.phoneHref} variant="inverse-outline">
            Call {contact.phones[0]?.label}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
