import type { ZoneId } from "@/lib/direction-zones";

export interface PlanRoom {
  zone: ZoneId;
  label: string;
  /** What is studied here, in one line. */
  note: string;
  /** x, y, width and height inside the 300×300 plan, north at the top. */
  box: [number, number, number, number];
}

export interface DirectionalPlanData {
  /** Read out by screen readers in place of the drawing. */
  description: string;
  rooms: PlanRoom[];
  /** Doorways as [x, y, width, height] gaps cut into the walls. */
  doors: [number, number, number, number][];
  /** Arrow at the main entrance: tip position and compass direction it travels. */
  entrance: { x: number; y: number; towards: "west" | "south" };
}

/*
 * Simplified teaching plans. Zoning follows common traditional associations and awaits the
 * consultant's approval. No plan here is a client's property.
 */
export const DIRECTIONAL_PLANS: Record<string, DirectionalPlanData> = {
  residential: {
    description:
      "Illustrative home plan with north at the top: prayer in the north-east, entrance and living in the east, kitchen in the south-east, main bedroom in the south-west, guests in the north-west and an open centre.",
    rooms: [
      { zone: "nw", label: "Guest room", note: "Rooms used from time to time", box: [0, 0, 104, 92] },
      { zone: "n", label: "Study", note: "Desks, openings and indirect light", box: [104, 0, 98, 92] },
      { zone: "ne", label: "Prayer", note: "A quiet corner, kept light", box: [202, 0, 98, 92] },
      { zone: "w", label: "Dining", note: "Meals and evening light", box: [0, 92, 104, 108] },
      { zone: "centre", label: "Open centre", note: "The Brahmasthan, left clear", box: [104, 92, 98, 108] },
      { zone: "e", label: "Living", note: "Main entrance and morning light", box: [202, 92, 98, 108] },
      { zone: "sw", label: "Main bedroom", note: "The most settled room", box: [0, 200, 116, 100] },
      { zone: "s", label: "Bedroom", note: "Rest, with shade considered", box: [116, 200, 92, 100] },
      { zone: "se", label: "Kitchen", note: "Cooking and electrical activity", box: [208, 200, 92, 100] },
    ],
    doors: [
      [296, 132, 8, 30], [198, 128, 8, 36], [100, 128, 8, 36], [138, 88, 28, 8],
      [74, 88, 24, 8], [232, 88, 28, 8], [74, 196, 26, 8], [132, 196, 26, 8], [234, 196, 28, 8],
    ],
    entrance: { x: 308, y: 147, towards: "west" },
  },
  commercial: {
    description:
      "Illustrative office plan with north at the top: reception in the north-east, entrance in the east, pantry and electrical in the south-east, owner's cabin in the south-west and visitors in the north-west.",
    rooms: [
      { zone: "nw", label: "Visitors", note: "Meetings and people passing through", box: [0, 0, 88, 100] },
      { zone: "n", label: "Accounts", note: "Desk direction and records", box: [88, 0, 100, 100] },
      { zone: "ne", label: "Reception", note: "First impression, kept open", box: [188, 0, 112, 100] },
      { zone: "w", label: "Team", note: "Workstations and seating direction", box: [0, 100, 88, 96] },
      { zone: "centre", label: "Open floor", note: "Clear movement through the centre", box: [88, 100, 112, 96] },
      { zone: "e", label: "Entry", note: "Position of the main door", box: [200, 100, 100, 96] },
      { zone: "sw", label: "Owner's cabin", note: "Seat of decision-making", box: [0, 196, 116, 104] },
      { zone: "s", label: "Storage", note: "Files and heavier items", box: [116, 196, 84, 104] },
      { zone: "se", label: "Pantry", note: "Heat and electrical panels", box: [200, 196, 100, 104] },
    ],
    doors: [
      [296, 126, 8, 42], [196, 126, 8, 44], [84, 126, 8, 44], [228, 96, 44, 8],
      [122, 96, 30, 8], [48, 96, 28, 8], [92, 192, 20, 8], [142, 192, 30, 8], [236, 192, 30, 8],
    ],
    entrance: { x: 308, y: 147, towards: "west" },
  },
  industrial: {
    description:
      "Illustrative factory plan with north at the top: administration in the north, gate in the east, boiler and electrical in the south-east, heavy machinery in the south, raw material in the south-west and finished goods in the north-west.",
    rooms: [
      { zone: "nw", label: "Finished goods", note: "Ready for dispatch", box: [0, 0, 112, 84] },
      { zone: "n", label: "Office", note: "Administration and records", box: [112, 0, 88, 84] },
      { zone: "ne", label: "Water, open", note: "Kept light and accessible", box: [200, 0, 100, 84] },
      { zone: "w", label: "Packing", note: "Movement towards dispatch", box: [0, 84, 84, 106] },
      { zone: "centre", label: "Work floor", note: "Clear movement of people and material", box: [84, 84, 132, 106] },
      { zone: "e", label: "Gate", note: "Entry of people and vehicles", box: [216, 84, 84, 106] },
      { zone: "sw", label: "Raw material", note: "Weight and long storage", box: [0, 190, 100, 110] },
      { zone: "s", label: "Machinery", note: "Heavy, fixed equipment", box: [100, 190, 108, 110] },
      { zone: "se", label: "Boiler, power", note: "Heat and electrical load", box: [208, 190, 92, 110] },
    ],
    doors: [
      [296, 112, 8, 50], [212, 112, 8, 50], [80, 112, 8, 50], [40, 80, 40, 8],
      [140, 80, 30, 8], [24, 186, 40, 8], [130, 186, 50, 8], [236, 186, 34, 8], [240, 80, 30, 8],
    ],
    entrance: { x: 308, y: 137, towards: "west" },
  },
  "plot-property": {
    description:
      "Illustrative open plot with north at the top, a road along its northern side, and the ground sloping gently from south-west to north-east.",
    rooms: [
      { zone: "nw", label: "North-West", note: "Neighbouring buildings and wind", box: [0, 0, 100, 100] },
      { zone: "n", label: "North", note: "Road level and possible gate positions", box: [100, 0, 100, 100] },
      { zone: "ne", label: "North-East", note: "Lower ground, water and openness", box: [200, 0, 100, 100] },
      { zone: "w", label: "West", note: "Boundary and late light", box: [0, 100, 100, 100] },
      { zone: "centre", label: "Centre", note: "Trees, wells or structures already there", box: [100, 100, 100, 100] },
      { zone: "e", label: "East", note: "Morning light and obstructions", box: [200, 100, 100, 100] },
      { zone: "sw", label: "South-West", note: "Higher ground and built weight", box: [0, 200, 100, 100] },
      { zone: "s", label: "South", note: "Shade and setback", box: [100, 200, 100, 100] },
      { zone: "se", label: "South-East", note: "Electrical supply and service points", box: [200, 200, 100, 100] },
    ],
    doors: [[128, -4, 44, 8]],
    entrance: { x: 150, y: -8, towards: "south" },
  },
};
