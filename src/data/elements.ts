import type { ElementName } from "@/components/illustrations/ElementSymbol";

export interface TraditionalElement {
  name: ElementName;
  english: string;
  direction: string;
  association: string;
  image: string;
  alt: string;
}

export const FIVE_ELEMENTS: readonly TraditionalElement[] = [
  {
    name: "Prithvi",
    english: "Earth",
    direction: "South-West",
    association: "Stability and support",
    image: "/images/panch-tatva-earth.jpg",
    alt: "Red-brown earth, dry and textured",
  },
  {
    name: "Jal",
    english: "Water",
    direction: "North and North-East",
    association: "Flow and clarity",
    image: "/images/panch-tatva-water.jpg",
    alt: "Rings spreading across clear water",
  },
  {
    name: "Agni",
    english: "Fire",
    direction: "South-East",
    association: "Heat and activity",
    image: "/images/panch-tatva-fire.jpg",
    alt: "A single clay diya burning in the dark",
  },
  {
    name: "Vayu",
    english: "Air",
    direction: "North-West",
    association: "Movement and breath",
    image: "/images/panch-tatva-air.jpg",
    alt: "White cotton cloth lifted by moving air",
  },
  {
    name: "Akash",
    english: "Space",
    direction: "Centre, the Brahmasthan",
    association: "Openness",
    image: "/images/panch-tatva-space.jpg",
    alt: "Open sky with soft white cloud",
  },
];
