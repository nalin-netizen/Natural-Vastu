/** Course facts from docs/client-source/vastu-professional-courses.pdf. */
export interface CourseTier {
  id: string;
  title: string;
  modules: number;
  hours: number;
  months: number;
  fee: string;
  kit: string;
  /** Modules this tier adds to the one before it. */
  adds: { label: string; topics: string }[];
}

export const CLASS_SCHEDULE = "2 hours a day, 3 days a week";

export const COURSE_TIERS: readonly CourseTier[] = [
  {
    id: "beginner",
    title: "Beginner",
    modules: 4,
    hours: 150,
    months: 6,
    fee: "₹40,000",
    kit: "Bag, compass, geometry box, set of yantras, Vastu chakra",
    adds: [
      { label: "Module 1", topics: "Vastu Shastra, Vastu Purusha and Mandala, inner and outer Devtas, five elements, 16 zones." },
      { label: "Module 2", topics: "Map drawing, reading site maps, compass handling, land and soil, plot shape, cuts and extensions." },
      { label: "Module 3", topics: "Surroundings, planets, astrology, numerology, Panchang, Vedha, Prahaar and Brahma Sthaan." },
      { label: "Module 4", topics: "Parts of the house, placement of objects, and natural energies in Vastu." },
    ],
  },
  {
    id: "advance",
    title: "Advance",
    modules: 8,
    hours: 300,
    months: 12,
    fee: "₹80,000",
    kit: "Bag, compass, geometry box, set of yantras, Vastu chakra",
    adds: [
      { label: "Module 5", topics: "Marma Sthaan and remedies, Panch Kosha, and the 45 Devtas in full." },
      { label: "Module 6", topics: "Nadi Astrology and Vastu studied together, and Nadi techniques applied to Vastu." },
      { label: "Module 7", topics: "Polarity and energy enhancement of Devtas." },
      { label: "Module 8", topics: "Ashta Siddhi and Nau Nidhi in Vastu." },
    ],
  },
  {
    id: "professional",
    title: "Professional",
    modules: 12,
    hours: 600,
    months: 24,
    fee: "₹1,50,000",
    kit: "Advance kit, energy detector and its tool kit",
    adds: [
      { label: "Module 9", topics: "Specific Devtas for specific Vastu, and the human mind in relation to Vastu Shastra." },
      { label: "Module 10", topics: "Hartmann and Curry lines, geopathic stress, IR and UV, aura and body checking." },
      { label: "Module 11", topics: "Using an energy detector and L-rods, and checking land, plots and chakras." },
      { label: "Module 12", topics: "Pyramids, spirals, studs, energies and their effects, and essential oils." },
    ],
  },
];
