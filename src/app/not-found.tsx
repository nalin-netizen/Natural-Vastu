import type { Metadata } from "next";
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
      <main id="main-content" className="bg-vastu-grid flex-1 bg-ivory">
        <Container className="py-16 lg:py-28">
          <p className="eyebrow mb-3 text-teal">404 · Not Found</p>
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
