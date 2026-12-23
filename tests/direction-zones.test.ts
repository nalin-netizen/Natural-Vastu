import { describe, expect, it } from "vitest";
import { DIRECTION_COLOURS } from "@/data/direction-colours";
import { DIRECTIONAL_PLANS } from "@/data/directional-plans";
import { listPropertySegments } from "@/data/static-site";
import { DIRECTION_ZONES } from "@/lib/direction-zones";

describe("Direction zones", () => {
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

    expect(DIRECTION_ZONES.map((z) => z.degrees)).toEqual([0, 45, 90, 135, 180, 225, 270, 315]);
  });

  it("gives every direction a colour palette", () => {
    for (const zone of DIRECTION_ZONES) expect(DIRECTION_COLOURS[zone.id].swatches).toHaveLength(3);
  });

  it("covers all nine zones once in every teaching plan, without overlaps", () => {
    for (const plan of Object.values(DIRECTIONAL_PLANS)) {
      expect(new Set(plan.rooms.map((room) => room.zone)).size).toBe(9);
      const area = plan.rooms.reduce((sum, { box }) => sum + box[2] * box[3], 0);
      expect(area).toBe(300 * 300);
    }
  });

  it("has a teaching plan for every property segment", () => {
    for (const segment of listPropertySegments()) expect(DIRECTIONAL_PLANS[segment.slug]).toBeDefined();
  });
});
