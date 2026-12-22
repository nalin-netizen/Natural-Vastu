import { describe, expect, it } from "vitest";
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

    const coords = new Set(DIRECTION_ZONES.map((z) => z.gridCell.join(",")));
    expect(coords.size).toBe(8);
    expect(coords.has("1,1")).toBe(false); // Center Brahmasthan reserved
  });
});
