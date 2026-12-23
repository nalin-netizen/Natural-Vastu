"use client";

import { useEffect, useRef, useState } from "react";
import type { EnquiryOutcome } from "@/components/forms/useEnquiry";
import { LinkButton, SubmitButton } from "@/components/ui/Button";
import { contact } from "@/lib/contact";
import { canDeliverEnquiries } from "@/lib/static-enquiry";

const SLOW_AFTER_MS = 6000;

/** Shared shell for every enquiry form: error, loading and outcome states. */
export function EnquiryForm({
  onSubmit,
  submitting,
  error,
  outcome,
  onEdit,
  children,
}: {
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
  submitting: boolean;
  error: string | null;
  outcome: EnquiryOutcome | null;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  const [slow, setSlow] = useState(false);
  // Set in the submit event itself: a second click can land before `submitting` re-renders.
  const locked = useRef(false);

  useEffect(() => {
    if (!submitting) return;
    const timer = setTimeout(() => setSlow(true), SLOW_AFTER_MS);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [submitting]);

  if (outcome) return <Outcome outcome={outcome} onEdit={onEdit} />;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (locked.current) return;
        locked.current = true;
        void onSubmit(event).finally(() => {
          locked.current = false;
        });
      }}
      noValidate
      aria-busy={submitting}
      className="space-y-6"
    >
      {children}
      {error && (
        <p role="alert" className="border-l-2 border-error pl-4 text-sm text-error">
          {error}
        </p>
      )}
      <SubmitButton
        loading={submitting}
        loadingLabel={canDeliverEnquiries ? "Sending…" : "Preparing…"}
      >
        {canDeliverEnquiries ? "Send enquiry" : "Continue to send"}
      </SubmitButton>
      <p role="status" className={slow ? "type-small text-muted" : "sr-only"}>
        {slow
          ? "This is taking a little longer than expected."
          : submitting && canDeliverEnquiries
            ? "Sending your enquiry"
            : ""}
      </p>
    </form>
  );
}

function Outcome({ outcome, onEdit }: { outcome: EnquiryOutcome; onEdit: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="fade border-t-2 border-teal pt-6">
      <h2 ref={headingRef} tabIndex={-1} className="type-sub scroll-mt-28 outline-none">
        {outcome.delivered ? "Your enquiry has been sent." : "One step left: send your enquiry."}
      </h2>
      <p className="mt-3 max-w-[56ch] text-muted">
        {outcome.delivered
          ? "We will review your details and contact you by phone or email."
          : "Your details are ready but have not been sent yet. Choose WhatsApp or email to send them, and attach a floor plan there if you have one."}
      </p>
      <p className="mt-4 text-sm">
        Reference <strong className="font-semibold">{outcome.reference}</strong>
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {outcome.delivered ? (
          <LinkButton href={contact.phoneHref} variant="secondary">
            Call us
          </LinkButton>
        ) : (
          <>
            <LinkButton href={outcome.whatsapp}>Send on WhatsApp</LinkButton>
            <LinkButton href={outcome.mailto} variant="secondary">
              Send by email
            </LinkButton>
            <button
              type="button"
              onClick={onEdit}
              className="min-h-12 px-2 text-sm font-semibold text-teal underline underline-offset-4 hover:text-teal-deep"
            >
              Edit details
            </button>
          </>
        )}
      </div>
    </div>
  );
}
