/**
 * Progress of the current client-side navigation, fed by src/instrumentation-client.ts.
 * Quick navigations finish before the first step, so they show no feedback at all.
 */
export type NavigationStep = "progress" | "skeleton" | "slow";

export interface PendingNavigation {
  path: string;
  href: string;
  step: NavigationStep;
  /** False for back and forward, which keep the old page so its scroll position survives. */
  withSkeleton: boolean;
}

const STEPS: [NavigationStep, number][] = [
  ["progress", 160],
  ["skeleton", 700],
  ["slow", 8000],
];

const listeners = new Set<() => void>();
let timers: ReturnType<typeof setTimeout>[] = [];
let pending: PendingNavigation | null = null;
let currentPath: string | null = null;
let loadingHref: string | null = null;

/** Treats /about and /about/ as the same page. */
export const normalisePath = (path: string) => path.replace(/\/+$/, "") || "/";

function update(next: PendingNavigation | null) {
  if (next === pending) return;
  pending = next;
  listeners.forEach((listener) => listener());
}

export function beginNavigation(href: string, withSkeleton = true) {
  timers.forEach(clearTimeout);
  timers = [];
  update(null);
  loadingHref = null;

  const path = normalisePath(new URL(href, window.location.href).pathname);
  if (path === currentPath) return; // an anchor or query change on the same page

  loadingHref = href;
  timers = STEPS.map(([step, delay]) =>
    setTimeout(() => update({ path, href, step, withSkeleton }), delay)
  );
}

/** Called once the destination is on screen. */
export function completeNavigation(pathname: string) {
  currentPath = normalisePath(pathname);
  timers.forEach(clearTimeout);
  timers = [];
  loadingHref = null;
  update(null);
}

/**
 * A script can fail to download when the connection drops or a new version has replaced it.
 * React cannot recover from that, so from then on links open as ordinary full page loads.
 */
export function recoverFromFailedScripts() {
  let failed = false;

  window.addEventListener(
    "error",
    (event) => {
      if (!(event.target instanceof HTMLScriptElement) || !event.target.src.includes("/_next/")) return;
      failed = true;
      if (loadingHref) window.location.assign(loadingHref);
    },
    true
  );

  window.addEventListener(
    "click",
    (event) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!failed || !link || link.origin !== window.location.origin) return;
      if (normalisePath(link.pathname) === currentPath) return;
      event.stopImmediatePropagation(); // skips the router; the browser follows the link itself
    },
    true
  );
}

export function subscribeToNavigation(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getPendingNavigation = () => pending;
