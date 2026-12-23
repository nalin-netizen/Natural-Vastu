"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  buildEnquiryMailto,
  buildEnquiryWhatsapp,
  dispatchStaticEnquiry,
  generateStaticReferenceCode,
} from "@/lib/static-enquiry";

export interface EnquiryOutcome {
  reference: string;
  delivered: boolean;
  mailto: string;
  whatsapp: string;
}

interface Enquiry {
  type: "consultation" | "contact" | "product" | "course";
  referencePrefix: string;
  subject: string;
  /** Label and value pairs for the message; empty values are left out. */
  summary: [label: string, value: string | number | undefined][];
  payload: Record<string, unknown>;
}

export function useEnquiry() {
  const [error, setError] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<EnquiryOutcome | null>(null);

  async function submit({ type, referencePrefix, subject, summary, payload }: Enquiry) {
    setError(null);
    const reference = generateStaticReferenceCode(referencePrefix);
    const result = await dispatchStaticEnquiry({ type, reference_code: reference, ...payload });
    if (result.status === "failed") {
      setError(result.error);
      return;
    }

    const delivered = result.status === "sent";
    if (delivered) {
      // Trigger lead conversion events strictly after confirmed endpoint acceptance (no PII).
      trackEvent("generate_lead", { enquiry_type: type });
      if (type === "product") trackEvent("product_enquiry", { enquiry_type: type });
      if (type === "course") trackEvent("course_enquiry", { enquiry_type: type });
    } else {
      trackEvent("consultation_handoff", { enquiry_type: type });
    }

    const title = `${subject} (${reference})`;
    const lines = summary.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
    setOutcome({
      reference,
      delivered,
      mailto: buildEnquiryMailto(title, lines),
      whatsapp: buildEnquiryWhatsapp(title, lines),
    });
  }

  return { error, outcome, submit, reset: () => setOutcome(null) };
}
