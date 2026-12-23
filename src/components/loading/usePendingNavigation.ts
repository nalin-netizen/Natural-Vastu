"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  getPendingNavigation,
  normalisePath,
  subscribeToNavigation,
} from "@/lib/navigation-state";

/** The navigation being waited for, or null. Clears in the same render that shows the destination. */
export function usePendingNavigation() {
  const pathname = usePathname();
  const pending = useSyncExternalStore(subscribeToNavigation, getPendingNavigation, () => null);
  return pending && pending.path !== normalisePath(pathname) ? pending : null;
}
