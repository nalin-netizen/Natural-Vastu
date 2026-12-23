import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { contact } from "@/lib/contact";

export function ConsultationCta({
  heading = "A better understanding of your space begins with a conversation.",
  description = "Speak with Natural Vastu in Kanpur about an on-site visit or a review of your floor plan.",
  href = "/book-consultation",
}: {
  heading?: string;
  description?: string;
  href?: string;
}) {
  return (
    <section data-tone="teal" className="on-teal bg-teal-deep py-14 text-white md:py-16 lg:py-20">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div>
          <h2 className="type-section max-w-[28ch]">{heading}</h2>
          <p className="mt-3 max-w-[56ch] text-balance text-on-teal">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
          <LinkButton href={href} variant="inverse">
            Book a Consultation
          </LinkButton>
          <LinkButton href={contact.phoneHref} variant="inverse-outline">
            Call {contact.phones[0]?.label}
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
