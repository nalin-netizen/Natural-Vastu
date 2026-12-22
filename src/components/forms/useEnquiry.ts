"use client";

import { useState } from "react";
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
    const title = `${subject} (${reference})`;
    const lines = summary.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
    setOutcome({
      reference,
      delivered: result.status === "sent",
      mailto: buildEnquiryMailto(title, lines),
      whatsapp: buildEnquiryWhatsapp(title, lines),
    });
  }

  return { error, outcome, submit, reset: () => setOutcome(null) };
}
