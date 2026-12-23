"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { usePendingNavigation } from "@/components/loading/usePendingNavigation";
import { completeNavigation } from "@/lib/navigation-state";

/** Thin bar at the top of the window while a page is on its way. Indeterminate, as progress is unknown. */
export function RouteProgress() {
  const pathname = usePathname();
  const pending = usePendingNavigation();

  useLayoutEffect(() => completeNavigation(pathname), [pathname]);

  return (
    <>
      <div className="route-progress" data-active={pending ? "" : undefined} aria-hidden="true" />
      <div role="status">
        {pending && pending.step !== "slow" && <span className="sr-only">Loading page</span>}
        {pending?.step === "slow" && (
          <div className="fade fixed inset-x-5 bottom-5 z-overlay mx-auto flex max-w-md flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-base border border-line bg-white px-5 py-3 shadow-overlay">
            <p className="type-small">This is taking a little longer than expected.</p>
            {/* A plain link: it loads the page afresh instead of waiting on the stalled request. */}
            <a
              href={pending.href}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-teal underline decoration-teal/35 underline-offset-[6px] hover:decoration-current"
            >
              Try again
            </a>
          </div>
        )}
      </div>
    </>
  );
}
