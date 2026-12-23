"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { PageErrorBoundary } from "@/components/loading/PageErrorBoundary";
import { RouteSkeleton } from "@/components/loading/RouteSkeleton";
import { usePendingNavigation } from "@/components/loading/usePendingNavigation";
import { fadeIn } from "@/lib/motion";

/**
 * Fades each new page in, and swaps in a skeleton of the destination when it is slow to arrive.
 * Route-level loading.tsx is not used: in a static export it appears only after the data has
 * arrived, and it moves the page content into a hidden block of the HTML.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const pending = usePendingNavigation();
  const contentRef = useRef<HTMLDivElement>(null);
  const shownPath = useRef(pathname);
  const leftAt = useRef<number | null>(null);
  const showSkeleton = pending !== null && pending.step !== "progress" && pending.withSkeleton;

  useLayoutEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    leftAt.current = null;
    fadeIn(contentRef.current);
  }, [pathname]);

  useLayoutEffect(() => {
    if (showSkeleton) {
      leftAt.current = window.scrollY;
      window.scrollTo(0, 0);
    } else if (leftAt.current !== null) {
      // The navigation was cancelled, so return the visitor to where they were.
      window.scrollTo(0, leftAt.current);
      leftAt.current = null;
    }
  }, [showSkeleton]);

  return (
    <div aria-busy={showSkeleton || undefined}>
      {showSkeleton && <RouteSkeleton path={pending.path} />}
      <div ref={contentRef} hidden={showSkeleton}>
        <PageErrorBoundary key={pathname}>{children}</PageErrorBoundary>
      </div>
    </div>
  );
}
