import { DirectionalLines } from "@/components/illustrations/DirectionalLines";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { contact } from "@/lib/contact";

export function ConsultationCta({
  heading = "Begin with a better understanding of your space.",
  description = "Connect with Natural Vastu for personalized consultation and guidance.",
  href = "/book-consultation",
}: {
  heading?: string;
  description?: string;
  href?: string;
}) {
  return (
    <section
      data-tone="teal"
      className="on-teal relative overflow-hidden bg-teal-deep py-16 text-white md:py-20 lg:py-28"
    >
      <DirectionalLines className="absolute top-1/2 -right-24 w-[34rem] -translate-y-1/2 text-white/10 max-md:hidden lg:right-0 lg:w-[44rem]" />
      <Container className="relative">
        <h2 className="type-page max-w-[20ch]">{heading}</h2>
        <p className="mt-4 max-w-[48ch] text-on-teal md:text-[1.0625rem]">{description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton href={href} variant="inverse">
            Book a Consultation
          </LinkButton>
          <LinkButton href={contact.phoneHref} variant="inverse-outline">
            Call Natural Vastu
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
