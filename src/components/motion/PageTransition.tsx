"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Lightweight route transition feedback without blocking paint or delaying navigation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="nv-page-enter">
      {children}
    </div>
  );
}
