import { beginNavigation, recoverFromFailedScripts } from "@/lib/navigation-state";

recoverFromFailedScripts();

/** Next.js calls this whenever a client-side navigation starts, including back and forward. */
export function onRouterTransitionStart(url: string, type: "push" | "replace" | "traverse") {
  beginNavigation(url, type !== "traverse");
}
