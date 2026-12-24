export interface ServiceDeepDetail {
  traditionalConcepts: Array<{ title: string; detail: string }>;
  methodology: string[];
  whatToExpect: string[];
  requiredInformation: string[];
  pricingNote: string;
  faqs: { id: string; title: string; content: string }[];
}

export const SERVICE_DEEP_DETAILS: Record<string, ServiceDeepDetail> = {
  "vastu-visit": {
    traditionalConcepts: [
      {
        title: "Compass degrees and the 16 zones",
        detail:
          "Bearings are taken on site, so rooms, entrances and utilities are marked by their measured direction.",
      },
      {
        title: "Vastu Purusha Mandala and Brahmasthan",
        detail:
          "The plan is read against the traditional 9×9 grid, with attention to the open centre.",
      },
      {
        title: "Panch Tatva and daylight",
        detail:
          "Studies how earth, water, fire, air, and space correspond to daylight, ventilation and movement through the rooms.",
      },
    ],
    methodology: [
      "Establish north on site with a compass.",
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
    faqs: [
      {
        id: "vastu-visit-1",
        title: "When is the best time for a Vastu Visit?",
        content:
          "Before a layout is fixed, if you are buying, building or renovating. Completed homes and workplaces can also be visited.",
      },
      {
        id: "vastu-visit-2",
        title: "Can you review a property without visiting?",
        content:
          "Yes. A scaled floor plan with compass bearings can be reviewed remotely. Which suits you is agreed after your enquiry.",
      },
      {
        id: "vastu-visit-3",
        title: "Do I need a floor plan?",
        content:
          "It helps, but it is not required to enquire. You can share one later by WhatsApp or email.",
      },
    ],
  },
  "vastu-dosh-nivaran": {
    traditionalConcepts: [
      {
        title: "Balancing without demolition",
        detail:
          "Addresses directional imbalances in completed homes and commercial buildings without structural demolition wherever practical.",
      },
      {
        title: "Entrances and use of rooms",
        detail:
          "Reviews doorway placement, kitchen fire-water alignment, and workspace seating using non-structural remedial adjustments.",
      },
      {
        title: "Strips and yantras",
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
      "A calm explanation of what was found and why it matters in the tradition.",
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
    faqs: [
      {
        id: "vastu-dosh-nivaran-1",
        title: "Does a Vastu Dosh mean something bad will happen?",
        content:
          "No. It describes a mismatch between a plan and traditional guidance. It is not a prediction, and there is no need for alarm.",
      },
      {
        id: "vastu-dosh-nivaran-2",
        title: "Will I need to demolish anything?",
        content:
          "In most completed homes and workplaces, no. Use of rooms, placement and colour are considered first.",
      },
      {
        id: "vastu-dosh-nivaran-3",
        title: "Do remedies guarantee a result?",
        content:
          "No. Vastu is a traditional advisory practice. Natural Vastu does not promise health, financial or personal outcomes.",
      },
    ],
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
    faqs: [
      {
        id: "vastu-products-1",
        title: "Do I need a product at all?",
        content:
          "Often a change in how a room is used is considered first. A product is suggested only if it suits your plan.",
      },
      {
        id: "vastu-products-2",
        title: "How are price and availability confirmed?",
        content:
          "Directly, by phone, email or WhatsApp, once we know the item and your property.",
      },
    ],
  },
  "energy-vastu": {
    traditionalConcepts: [
      {
        title: "Five-Step Advanced Energy Vastu Technology",
        detail:
          "Combines main gate energy scanning, four-category underground negative energy detection with centre-point mapping, structure analysis, cosmic energy connection, and final verification.",
      },
      {
        title: "Space Surgery Without Demolition",
        detail:
          "Addresses structural and directional irregularities through practical Space Surgery techniques and equipment-assisted balancing without unnecessary demolition.",
      },
      {
        title: "Energy, Aroma and Environmental Harmony",
        detail:
          "Evaluates residential homes, commercial establishments, industrial plants and plots alongside daylight, airflow and overall premises energy balance.",
      },
    ],
    methodology: [
      "Step 1 (Main Gate Energy Scanning): Assess main entrance direction, position and incoming energy indications.",
      "Step 2 (Underground Negative Energy Detection): Scan four categories of underground influences and map their centre points.",
      "Step 3 (Structure Analysis & Space Surgery): Evaluate room, machinery or workstation zones and apply non-demolition remedies.",
      "Step 4 & 5 (Cosmic Connection & Final Verification): Rebalance the complete building energy environment and demonstrate results transparently.",
    ],
    whatToExpect: [
      "Calm, grounded evaluation of how energy and movement feel across key rooms.",
      "Practical recommendations using lighting, natural materials, and traditional practices.",
      "Observations presented as tradition, not as scientific measurement.",
    ],
    requiredInformation: [
      "Property type and floor layout",
      "Photographs of primary rooms, entrance, and natural light sources",
      "Notes on daily occupancy and rooms needing greater calm or focus",
    ],
    pricingNote:
      "Request consultation for an individual scope and fee estimate suited to your property size.",
    faqs: [
      {
        id: "energy-vastu-1",
        title: "Is this a scientific measurement of energy?",
        content:
          "No. Energy Vastu is a traditional practice. Its observations are offered as guidance, not as scientific measurement.",
      },
      {
        id: "energy-vastu-2",
        title: "What changes might be suggested?",
        content:
          "Usually light, ventilation, clutter, natural materials and the use of rooms, alongside traditional balancing practices.",
      },
    ],
  },
  "colour-vastu": {
    traditionalConcepts: [
      {
        title: "Directions, elements and colour",
        detail:
          "Traditional Vastu links cardinal and ordinal directions with natural elemental palettes that complement light conditions and room function.",
      },
      {
        title: "Room by room",
        detail:
          "Pairs soothing wall neutrals, warm timber, natural stone, and measured accent shades suited to bedrooms, study areas, living rooms, and offices.",
      },
      {
        title: "Workplaces and brand colours",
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
    faqs: [
      {
        id: "colour-vastu-1",
        title: "Do I have to repaint the whole house?",
        content:
          "No. Furnishings, accents or a single wall may be enough, depending on the room.",
      },
      {
        id: "colour-vastu-2",
        title: "Are direction colours fixed rules?",
        content:
          "No. Schools of Vastu differ. Daylight, finishes and the purpose of the room are considered as well.",
      },
      {
        id: "colour-vastu-3",
        title: "Can you work with my designer or painter?",
        content:
          "Yes. The guidance is given room by room so that it can be shared with them.",
      },
    ],
  },
  "advanced-remedies": {
    traditionalConcepts: [
      {
        title: "Marma Sthaan and the 45 Devtas",
        detail:
          "Advanced study places the 45 Devtas and the sensitive Marma points of the mandala over a complex plan.",
      },
      {
        title: "Astro-Vastu",
        detail:
          "Where helpful and requested, integrates traditional Astrology chart alignment with residential or commercial layout specifics.",
      },
      {
        title: "Space Surgery & non-structural solutions",
        detail:
          "Applies specialized non-demolition Space Surgery adjustments, customized metal strips, pyramids or layout sequencing for properties with fixed constraints.",
      },
    ],
    methodology: [
      "Study directions and zones across the whole property plan.",
      "Evaluate immovable structural constraints such as rented premises or fixed industrial machinery.",
      "Design a phased, individualized remedial plan with precise placement instructions.",
    ],
    whatToExpect: [
      "A detailed consultation suited to complex residential, commercial, or industrial footprints.",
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
    faqs: [
      {
        id: "advanced-remedies-1",
        title: "Who is this service for?",
        content:
          "Complex plans, rented premises, or properties where walls and machinery cannot be moved.",
      },
      {
        id: "advanced-remedies-2",
        title: "Is astrology required?",
        content:
          "No. Birth details are used only if you ask for a combined Astro-Vastu consultation.",
      },
      {
        id: "advanced-remedies-3",
        title: "How is the fee decided?",
        content:
          "Individually, after reviewing the plan and its complexity.",
      },
    ],
  },
};
