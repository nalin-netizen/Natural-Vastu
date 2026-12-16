export interface DirectionZone {
  id:
    | "north"
    | "north-east"
    | "east"
    | "south-east"
    | "south"
    | "south-west"
    | "west"
    | "north-west";
  label: string;
  shortLabel: string;
  degrees: number;
  traditionalFocus: string;
  spatialGuidance: string;
  architecturalNote: string;
  /** SVG 3x3 mandala grid coordinates [col 0..2, row 0..2] */
  gridCell: [number, number];
}

/**
 * Eight cardinal and ordinal directions used in traditional Vastu floor-plan assessments.
 * Tone is educational and architectural without fear-based language or unverified guarantees.
 */
export const DIRECTION_ZONES: readonly DirectionZone[] = [
  {
    id: "north",
    label: "North",
    shortLabel: "N",
    degrees: 0,
    traditionalFocus: "Clear circulation & workspace orientation",
    spatialGuidance:
      "Traditionally reviewed for natural indirect daylight, uncluttered entry transitions, and active workspaces or study desks.",
    architecturalNote:
      "Benefits from balanced window openings and lighter tonal finishes.",
    gridCell: [1, 0],
  },
  {
    id: "north-east",
    label: "North-East",
    shortLabel: "NE",
    degrees: 45,
    traditionalFocus: "Morning light & quiet contemplative spaces",
    spatialGuidance:
      "Conventional Vastu layouts prioritize openness, calm circulation, prayer corners, or quiet reading zones toward the north-east.",
    architecturalNote:
      "Avoids heavy vertical storage where natural morning sun enters cleanly.",
    gridCell: [2, 0],
  },
  {
    id: "east",
    label: "East",
    shortLabel: "E",
    degrees: 90,
    traditionalFocus: "Sunrise exposure & primary welcoming zones",
    spatialGuidance:
      "Evaluated carefully for living spaces, dining areas, and entrances that receive gentle early-morning light and fresh ventilation.",
    architecturalNote:
      "Suited to open verandas, large glazing, and natural breathable materials.",
    gridCell: [2, 1],
  },
  {
    id: "south-east",
    label: "South-East",
    shortLabel: "SE",
    degrees: 135,
    traditionalFocus: "Thermal activity, kitchen & utility zones",
    spatialGuidance:
      "Traditionally aligned with kitchens, electrical distribution panels, and active domestic utility areas that generate heat.",
    architecturalNote:
      "Paired with warm natural tones, structured ventilation, and safe task lighting.",
    gridCell: [2, 2],
  },
  {
    id: "south",
    label: "South",
    shortLabel: "S",
    degrees: 180,
    traditionalFocus: "Thermal mass, shaded walls & rest zones",
    spatialGuidance:
      "Assessed for bedroom placement, deeper structural walls, and balanced shading strategies against intense afternoon solar gain.",
    architecturalNote:
      "Responds well to solid masonry proportions and earthier interior palettes.",
    gridCell: [1, 2],
  },
  {
    id: "south-west",
    label: "South-West",
    shortLabel: "SW",
    degrees: 225,
    traditionalFocus: "Grounded primary rooms & stability",
    spatialGuidance:
      "Traditionally reserved for primary bedrooms, key executive desks, or archival storage where grounded quiet is desired.",
    architecturalNote:
      "Uses measured solid massing, natural timber, and restrained window glazing.",
    gridCell: [0, 2],
  },
  {
    id: "west",
    label: "West",
    shortLabel: "W",
    degrees: 270,
    traditionalFocus: "Evening transition, dining & study zones",
    spatialGuidance:
      "Evaluated alongside late-day solar angles for dining rooms, secondary bedrooms, or structured household storage.",
    architecturalNote:
      "Often buffered with exterior louvers, overhangs, or courtyard planting.",
    gridCell: [0, 1],
  },
  {
    id: "north-west",
    label: "North-West",
    shortLabel: "NW",
    degrees: 315,
    traditionalFocus: "Ventilation flow & guest or movement areas",
    spatialGuidance:
      "Traditionally associated with cross-ventilation patterns, guest suites, utility movement, or finished-goods dispatch in workspaces.",
    architecturalNote:
      "Supports adaptable room functions and uncluttered doorway clearances.",
    gridCell: [0, 0],
  },
] as const;

export function computeShortestCompassDelta(
  currentAngle: number,
  targetDegrees: number
): number {
  const normalizedCurrent = ((currentAngle % 360) + 360) % 360;
  let delta = targetDegrees - normalizedCurrent;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  return currentAngle + delta;
}
