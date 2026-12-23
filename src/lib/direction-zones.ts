/** Position in the 3×3 plan grid, north at the top. The centre belongs to the Brahmasthan. */
export type DirectionId = "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw";
export type ZoneId = DirectionId | "centre";

export interface DirectionZone {
  id: DirectionId;
  label: string;
  shortLabel: string;
  sanskrit: string;
  degrees: number;
  /** Ashta Dikpala, the traditional guardian of the direction. */
  guardian: string;
  association: string;
  traditionalFocus: string;
  spatialGuidance: string;
}

/**
 * Eight directions used in traditional Vastu plan reading. Associations differ between schools, so
 * this text is educational and awaits approval by the consultant (docs/redesign-v20/REPORT.md).
 */
export const DIRECTION_ZONES: readonly DirectionZone[] = [
  {
    id: "n",
    label: "North",
    shortLabel: "N",
    sanskrit: "Uttara",
    degrees: 0,
    guardian: "Kubera",
    association: "Water (Jal)",
    traditionalFocus: "Openings, movement and places of work",
    spatialGuidance:
      "Traditionally kept light and uncluttered. Study desks, workspaces and larger openings are often considered here.",
  },
  {
    id: "ne",
    label: "North-East",
    shortLabel: "NE",
    sanskrit: "Ishanya",
    degrees: 45,
    guardian: "Ishana",
    association: "Water (Jal)",
    traditionalFocus: "Prayer, study and quiet",
    spatialGuidance:
      "Associated with the first light of day. A prayer corner, a reading place or simply open space is traditionally preferred to heavy storage.",
  },
  {
    id: "e",
    label: "East",
    shortLabel: "E",
    sanskrit: "Purva",
    degrees: 90,
    guardian: "Indra",
    association: "The rising sun",
    traditionalFocus: "Arrival, morning light and gathering",
    spatialGuidance:
      "Entrances, living rooms and dining areas that receive morning light are commonly reviewed in this direction.",
  },
  {
    id: "se",
    label: "South-East",
    shortLabel: "SE",
    sanskrit: "Agneya",
    degrees: 135,
    guardian: "Agni",
    association: "Fire (Agni)",
    traditionalFocus: "Cooking, heat and electrical activity",
    spatialGuidance:
      "The traditional place of the kitchen. Electrical panels and equipment that gives off heat are also studied here.",
  },
  {
    id: "s",
    label: "South",
    shortLabel: "S",
    sanskrit: "Dakshina",
    degrees: 180,
    guardian: "Yama",
    association: "The midday sun",
    traditionalFocus: "Rest and settled rooms",
    spatialGuidance:
      "Often considered for bedrooms and quieter rooms, with attention to shade from the strong midday sun.",
  },
  {
    id: "sw",
    label: "South-West",
    shortLabel: "SW",
    sanskrit: "Nairutya",
    degrees: 225,
    guardian: "Nirriti",
    association: "Earth (Prithvi)",
    traditionalFocus: "Stability and weight",
    spatialGuidance:
      "Traditionally reserved for the main bedroom, the owner's desk or heavier storage, where a settled place is wanted.",
  },
  {
    id: "w",
    label: "West",
    shortLabel: "W",
    sanskrit: "Paschima",
    degrees: 270,
    guardian: "Varuna",
    association: "The setting sun",
    traditionalFocus: "Dining, study and the close of day",
    spatialGuidance:
      "Dining rooms, children's rooms and household storage are commonly reviewed here, alongside late-afternoon light.",
  },
  {
    id: "nw",
    label: "North-West",
    shortLabel: "NW",
    sanskrit: "Vayavya",
    degrees: 315,
    guardian: "Vayu",
    association: "Air (Vayu)",
    traditionalFocus: "Air, guests and things that move on",
    spatialGuidance:
      "Associated with movement. Guest rooms, ventilation and, in workplaces, goods ready for dispatch are often placed here.",
  },
];
