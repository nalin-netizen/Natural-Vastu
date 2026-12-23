import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  beginNavigation,
  completeNavigation,
  getPendingNavigation,
} from "@/lib/navigation-state";

describe("navigation feedback", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("window", { location: { href: "https://example.test/" } });
    completeNavigation("/");
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("shows nothing for a quick navigation", () => {
    beginNavigation("/about/");
    vi.advanceTimersByTime(150);
    completeNavigation("/about/");
    vi.advanceTimersByTime(20_000);
    expect(getPendingNavigation()).toBeNull();
  });

  it("steps from progress to skeleton to slow", () => {
    beginNavigation("/services/");
    vi.advanceTimersByTime(200);
    expect(getPendingNavigation()).toMatchObject({ path: "/services", step: "progress" });
    vi.advanceTimersByTime(600);
    expect(getPendingNavigation()?.step).toBe("skeleton");
    vi.advanceTimersByTime(8000);
    expect(getPendingNavigation()?.step).toBe("slow");
  });

  it("ignores anchors and queries on the current page", () => {
    beginNavigation("/#catalogue");
    vi.advanceTimersByTime(20_000);
    expect(getPendingNavigation()).toBeNull();
  });

  it("replaces a pending navigation, and drops it when the visitor returns", () => {
    beginNavigation("/insights/");
    vi.advanceTimersByTime(900);
    beginNavigation("/contact/");
    expect(getPendingNavigation()).toBeNull();
    vi.advanceTimersByTime(200);
    expect(getPendingNavigation()?.path).toBe("/contact");
    beginNavigation("/");
    vi.advanceTimersByTime(20_000);
    expect(getPendingNavigation()).toBeNull();
  });
});
