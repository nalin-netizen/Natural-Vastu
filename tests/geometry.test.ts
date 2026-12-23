import { describe, expect, it } from "vitest";
import { turnTo } from "@/components/illustrations/geometry";
import { DIRECTION_ZONES } from "@/lib/direction-zones";

describe("turnTo", () => {
  it("crosses north instead of turning back round the dial", () => {
    expect(turnTo(315, 0)).toBe(360);
    expect(turnTo(0, 315)).toBe(-45);
    expect(turnTo(360, 45)).toBe(405);
  });

  it("reaches every direction from every other within half a turn", () => {
    for (const from of [-405, -45, 0, 90, 225, 720]) {
      for (const { degrees } of DIRECTION_ZONES) {
        const next = turnTo(from, degrees);
        expect(((next % 360) + 360) % 360).toBe(degrees);
        expect(Math.abs(next - from)).toBeLessThanOrEqual(180);
      }
    }
  });
});
