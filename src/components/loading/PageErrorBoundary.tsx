"use client";

import { Component } from "react";
import { unstable_rethrow } from "next/navigation";
import { LinkButton, buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";

/**
 * Keeps the header and footer when a page fails to display. Used instead of a route-level
 * error.tsx, whose separate script caused hydration errors whenever it arrived late.
 * Give it the pathname as its key so that moving to another page clears the error.
 */
export class PageErrorBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError(error: unknown) {
    unstable_rethrow(error); // not-found and redirect signals belong to Next.js
    return { failed: true };
  }

  render() {
    return this.state.failed ? <PageError /> : this.props.children;
  }
}

function PageError() {
  return (
    <div data-tone="ivory" className="bg-ivory">
      <Container className="py-16 lg:py-28">
        <div role="alert">
          <h1 className="type-page">This page could not be displayed.</h1>
          <p className="mt-4 max-w-[48ch] text-muted">
            Please try again. If it keeps happening, contact us and we will help you directly.
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {/* A reload also recovers from a script that failed to download, which a re-render cannot. */}
          <button type="button" onClick={() => window.location.reload()} className={buttonClasses()}>
            Try again
          </button>
          <LinkButton href="/contact" variant="secondary">
            Contact Natural Vastu
          </LinkButton>
        </div>
      </Container>
    </div>
  );
}
