import type { Metadata } from "next";
import { DirectionalLines } from "@/components/illustrations/DirectionalLines";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main-content" className="relative flex-1 overflow-hidden bg-ivory">
        <DirectionalLines className="absolute top-1/2 right-0 w-[40rem] -translate-y-1/2 text-brass/30 max-lg:hidden" />
        <Container className="relative py-16 lg:py-28">
          <h1 className="type-page">We can&apos;t find that page.</h1>
          <p className="mt-4 max-w-[48ch] text-muted">
            The address may have moved or been typed incorrectly. Return to the homepage or browse
            our consultancy services.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/">Go to homepage</LinkButton>
            <LinkButton href="/services" variant="secondary">
              Explore Vastu services
            </LinkButton>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
