/** Page content and photographs share this fade; keep it in step with --duration-page in globals.css. */
const FADE_MS = 200;

export function fadeIn(element: Element | null) {
  if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE_MS, easing: "ease-out" });
}
