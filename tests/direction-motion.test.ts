import { describe, expect, it } from "vitest";
import {
  DIRECTION_ZONES,
  computeShortestCompassDelta,
} from "@/lib/direction-zones";
import { MOTION_DURATION } from "@/lib/motion";

describe("V10.0 Direction Explorer & Motion Tokens", () => {
  it("defines all eight cardinal and ordinal Vastu directions cleanly", () => {
    expect(DIRECTION_ZONES).toHaveLength(8);
    expect(DIRECTION_ZONES.map((z) => z.label)).toEqual([
      "North",
      "North-East",
      "East",
      "South-East",
      "South",
      "South-West",
      "West",
      "North-West",
    ]);

    const coords = new Set(DIRECTION_ZONES.map((z) => z.gridCell.join(",")));
    expect(coords.size).toBe(8);
    expect(coords.has("1,1")).toBe(false); // Center Brahmasthan reserved
  });

  it("rotates the compass along the shortest angular arc", () => {
    expect(computeShortestCompassDelta(315, 0)).toBe(360);
    expect(computeShortestCompassDelta(0, 315)).toBe(-45);
    expect(computeShortestCompassDelta(360, 90)).toBe(450);
    expect(computeShortestCompassDelta(45, 225)).toBe(225);
  });

  it("keeps centralized motion timings within calm architectural bounds", () => {
    expect(MOTION_DURATION.fast).toBeGreaterThanOrEqual(120);
    expect(MOTION_DURATION.fast).toBeLessThanOrEqual(180);
    expect(MOTION_DURATION.standard).toBeLessThanOrEqual(300);
    expect(MOTION_DURATION.image).toBeLessThanOrEqual(600);
    expect(MOTION_DURATION.reveal).toBeLessThanOrEqual(800);
    expect(MOTION_DURATION.hero).toBeLessThanOrEqual(1200);
  });
});
