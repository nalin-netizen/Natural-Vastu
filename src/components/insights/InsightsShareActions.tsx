"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function InsightsShareActions({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      if (navigator.share) {
        await navigator.share({ title, url: window.location.href });
      }
    }
  }

  return (
    <button
      type="button"
      onClick={copyUrl}
      className="inline-flex min-h-11 items-center gap-2 rounded-base border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
    >
      {copied ? (
        <>
          <Check className="size-4 text-teal" aria-hidden="true" />
          Link copied
        </>
      ) : (
        <>
          <Share2 className="size-4" aria-hidden="true" />
          Share article
        </>
      )}
    </button>
  );
}
