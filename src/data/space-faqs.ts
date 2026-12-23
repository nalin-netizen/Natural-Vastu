/** Questions shown on each property page. Answers restate the published consultation scope. */
export const SPACE_FAQS: Record<string, { id: string; title: string; content: string }[]> = {
  residential: [
    {
      id: "home-flat",
      title: "Can a flat or rented home be reviewed?",
      content:
        "Yes. In completed and rented homes the focus is on how rooms are used, placement and colour rather than structural change.",
    },
    {
      id: "home-new",
      title: "Should we consult before building or after?",
      content:
        "Before the layout is fixed is easiest, because rooms can still be moved on paper. A finished home can be reviewed at any time.",
    },
  ],
  commercial: [
    {
      id: "work-open",
      title: "Does the business need to close during a visit?",
      content:
        "Timing is agreed with you beforehand. A scaled floor plan can also be reviewed remotely.",
    },
    {
      id: "work-results",
      title: "Will Vastu improve sales or profit?",
      content:
        "Natural Vastu makes no promise of business results. The consultation looks at layout, direction and how people move and work.",
    },
  ],
  industrial: [
    {
      id: "plant-machines",
      title: "What if machinery cannot be moved?",
      content:
        "Fixed machinery is treated as a given. Guidance then concentrates on storage, movement, entrances and non-structural remedies.",
    },
    {
      id: "plant-safety",
      title: "Does this replace safety or engineering advice?",
      content:
        "No. Statutory, fire, electrical and structural requirements always come first and remain with your qualified professionals.",
    },
  ],
  "plot-property": [
    {
      id: "plot-before",
      title: "When should a plot be reviewed?",
      content:
        "Ideally before purchase, or before the building is designed. Road position, shape, slope and surroundings are studied on site.",
    },
    {
      id: "plot-legal",
      title: "Does the review cover title and permissions?",
      content:
        "No. Ownership, land use, soil testing and approvals need your lawyer, engineer and local authority.",
    },
  ],
};
