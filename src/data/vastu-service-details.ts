export interface ServiceDeepDetail {
  traditionalConcepts: Array<{ title: string; detail: string }>;
  methodology: string[];
  whatToExpect: string[];
  requiredInformation: string[];
  pricingNote: string;
}

export const SERVICE_DEEP_DETAILS: Record<string, ServiceDeepDetail> = {
  "vastu-visit": {
    traditionalConcepts: [
      {
        title: "True Compass Degree & 16-Zone Mapping",
        detail:
          "Accurate on-site degree verification ensures rooms, entrances, and utilities are mapped to their actual orientation rather than visual guesswork.",
      },
      {
        title: "Vastu Purusha Mandala & Brahmasthan",
        detail:
          "Examines structural zoning, central openness, and load distribution across the traditional 9x9 and 3x3 spatial grids.",
      },
      {
        title: "Panch Tatva & Natural Daylight",
        detail:
          "Studies how earth, water, fire, air, and space correspond to sunlight ingress, cross-ventilation, and functional movement.",
      },
    ],
    methodology: [
      "Verify true directional north with calibrated compass instruments.",
      "Map existing rooms, doorways, kitchen, water sources, and utilities onto the layout.",
      "Review occupant routines or commercial operational workflow alongside traditional zoning.",
      "Deliver prioritized recommendations focusing on practical adjustments first.",
    ],
    whatToExpect: [
      "Clear explanation of directional alignments and functional zone observations.",
      "Actionable guidance for room usage, entrance orientation, and layout improvements.",
      "Follow-up discussion to clarify implementation priorities.",
    ],
    requiredInformation: [
      "Scaled floor plan or architectural layout drawing (if available)",
      "Property address, city, and current construction/occupancy status",
      "Specific questions or goals for the home, office, or industrial site",
    ],
    pricingNote:
      "Consultation charges depend on property category, built-up area, and location (on-site vs. remote layout review). Exact details are shared after reviewing your enquiry.",
  },
  "vastu-dosh-nivaran": {
    traditionalConcepts: [
      {
        title: "Non-Demolition Elemental Balancing",
        detail:
          "Addresses directional imbalances in completed homes and commercial buildings without structural demolition wherever practical.",
      },
      {
        title: "Entrance & Functional Zone Calibration",
        detail:
          "Reviews doorway placement, kitchen fire-water alignment, and workspace seating using non-structural remedial adjustments.",
      },
      {
        title: "Directional Strip & Yantra Placement",
        detail:
          "Applies traditional metal strips, copper yantras, or pyramids selectively based on verified zone findings.",
      },
    ],
    methodology: [
      "Diagnose specific directional imbalances across the floor plan or on-site.",
      "Identify practical room re-purposing or object-placement shifts before recommending products.",
      "Specify exact non-demolition remedies suited to existing interiors and rented constraints.",
    ],
    whatToExpect: [
      "Focused report of identified directional concerns without fear-based language.",
      "Step-by-step non-structural correction sequence.",
      "Guidance on whether any traditional Vastu products are genuinely needed.",
    ],
    requiredInformation: [
      "Floor plan with clear compass north indication or site photographs",
      "Details of structural constraints (e.g. rented apartment or completed showroom)",
      "Summary of areas where occupants experience discomfort or imbalance",
    ],
    pricingNote:
      "Scope and fee are shared transparently after reviewing your property layout and whether an on-site visit is required.",
  },
  "vastu-products": {
    traditionalConcepts: [
      {
        title: "Vastu yantras",
        detail:
          "Traditional geometric yantras prepared for directional and spatial balancing.",
      },
      {
        title: "Pyramids and strips",
        detail:
          "Used as non-demolition remedy elements, without structural modification to floors or walls.",
      },
    ],
    methodology: [
      "Review the property layout and directional zones.",
      "Consider practical room and object-placement changes before recommending products.",
      "Advise on suitable products and where each should be placed.",
    ],
    whatToExpect: [
      "Guidance on whether any traditional Vastu products are genuinely needed.",
      "Placement advice specific to your floor plan.",
    ],
    requiredInformation: [
      "Floor plan with compass north indicated, if available",
      "Property type and city",
      "The product or concern you are enquiring about",
    ],
    pricingNote:
      "Products are supplied on enquiry. Availability and price are confirmed directly by our team.",
  },
  "energy-vastu": {
    traditionalConcepts: [
      {
        title: "Subtle Spatial Balance & Flow",
        detail:
          "Traditional Energy Vastu examines how clutter, stagnant zones, lighting, and directional alignment shape everyday calm inside a building.",
      },
      {
        title: "Traditional Energy Instruments & Aroma",
        detail:
          "Incorporates classical Energy Vastu and Aroma Vastu observations alongside natural daylight and ventilation practices.",
      },
      {
        title: "Land & Built-Space Harmony",
        detail:
          "Considers surrounding site influences, entry transitions, and quiet contemplative zones.",
      },
    ],
    methodology: [
      "Review overall layout calm, daylight access, ventilation, and room usage patterns.",
      "Assess energy balance across residential living areas, clinics, or workplaces.",
      "Recommend practical spatial decluttering, traditional balancing practices, and tailored adjustments.",
    ],
    whatToExpect: [
      "Calm, grounded evaluation of how energy and movement feel across key rooms.",
      "Practical recommendations using lighting, natural materials, and traditional practices.",
      "No exaggerated or scientifically unproven claims.",
    ],
    requiredInformation: [
      "Property type and floor layout",
      "Photographs of primary rooms, entrance, and natural light sources",
      "Notes on daily occupancy and rooms needing greater calm or focus",
    ],
    pricingNote:
      "Request consultation for an individual scope and fee estimate suited to your property size.",
  },
  "colour-vastu": {
    traditionalConcepts: [
      {
        title: "Directional Colour & Element Association",
        detail:
          "Traditional Vastu links cardinal and ordinal directions with natural elemental palettes that complement light conditions and room function.",
      },
      {
        title: "Room-Wise Tonal Restraint",
        detail:
          "Pairs soothing wall neutrals, warm timber, natural stone, and measured accent shades suited to bedrooms, study areas, living rooms, and offices.",
      },
      {
        title: "Commercial Brand & Workspace Harmony",
        detail:
          "Balances traditional directional suitability with contemporary interior palettes and workplace clarity.",
      },
    ],
    methodology: [
      "Confirm compass orientation for every room on your floor plan.",
      "Review natural daylight exposure, ceiling height, and room purpose.",
      "Prepare a room-by-room wall, soft-furnishing, and accent colour guide.",
    ],
    whatToExpect: [
      "Room-wise colour guidance coordinated with your interior designer or painter.",
      "Practical choices that respect modern architectural aesthetics.",
      "Non-structural colour adjustments for completed homes or offices.",
    ],
    requiredInformation: [
      "Floor plan showing room labels and compass orientation",
      "Current lighting conditions and existing furniture/flooring finishes",
      "Whether the property is undergoing fresh painting or subtle accent updates",
    ],
    pricingNote:
      "Available as a focused Colour Vastu review or combined with a full Vastu Visit.",
  },
  "advanced-remedies": {
    traditionalConcepts: [
      {
        title: "Marma Sthaan & 45 Devtas",
        detail:
          "Advanced consultation draws upon 45-Devta energy fields, Marma points, and Nadi-informed spatial diagnostics for complex layouts.",
      },
      {
        title: "Combined Astro-Vastu Perspective",
        detail:
          "Where helpful and requested, integrates traditional Astrology chart alignment with residential or commercial layout specifics.",
      },
      {
        title: "Precision Non-Structural Solutions",
        detail:
          "Uses customized metal strips, pyramids, spirals, or layout sequencing for properties with immovable structural constraints.",
      },
    ],
    methodology: [
      "Conduct detailed directional and zonal diagnostics across the property plan.",
      "Evaluate immovable structural constraints such as rented premises or fixed industrial machinery.",
      "Design a phased, individualized remedial plan with precise placement instructions.",
    ],
    whatToExpect: [
      "Deep diagnostic consultation suited to complex residential, commercial, or industrial footprints.",
      "Exact placement specifications rather than generic product kits.",
      "Dedicated implementation guidance and follow-up review.",
    ],
    requiredInformation: [
      "Detailed floor plan or industrial site layout",
      "Existing structural limitations and operational constraints",
      "Optional birth details if combined Astro-Vastu correlation is requested",
    ],
    pricingNote:
      "Scope and fee are agreed individually after reviewing the complexity of your layout.",
  },
};
