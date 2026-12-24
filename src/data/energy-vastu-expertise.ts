/**
 * Client-approved content for Natural Vastu's 4 property-type Advanced Energy Vastu
 * programs (Industrial, Commercial, Residential, Plot) and 11 Expertise areas.
 */

export interface EnergyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  objective: string;
  spaceSurgeryNote?: string;
}

export interface SectorDetail {
  title: string;
  items: string[];
}

export interface SpaceEnergyProfile {
  eyebrow: string;
  headline: string;
  subheadline: string;
  introParagraphs: string[];
  closingHighlight: string;
  whyHeading: string;
  whyIntro: string;
  whyPoints: string[];
  whyQuote: string;
  fiveStepHeading: string;
  fiveStepIntro?: string;
  fiveSteps: EnergyStep[];
  offeringsHeading: string;
  offeringsIntro: string;
  numberedServices?: string[];
  sectorCategories?: SectorDetail[];
  industriesServed?: {
    heading: string;
    intro: string;
    items: string[];
    note: string;
  };
  whoHeading: string;
  whoPoints: string[];
  whoNote?: string;
  processHeading: string;
  processSubtitle: string;
  processStages: { title: string; detail: string }[];
  ctaHeadline: string;
  ctaTagline: string;
  ctaBullets: string[];
  ctaBody: string;
  brandFooterTagline: string;
}

export const WHY_NATURAL_VASTU_FIVE_DIMENSIONS = [
  {
    number: "01",
    title: "Traditional Vastu Wisdom",
    detail: "Application of traditional Vastu principles, directional knowledge and practical space planning.",
  },
  {
    number: "02",
    title: "Advanced Energy Scanning",
    detail: "Specialised equipment-based assessment of the building's energy environment.",
  },
  {
    number: "03",
    title: "Underground Energy Investigation",
    detail: "Four-category assessment and centre-point mapping of selected underground energy influences.",
  },
  {
    number: "04",
    title: "Advanced Space Surgery",
    detail: "Practical corrective solutions without unnecessary demolition, wherever feasible.",
  },
  {
    number: "05",
    title: "Complete Energy Balancing",
    detail: "Specialised equipment-assisted assessment, cosmic energy connection and final verification of the entire premises.",
  },
] as const;

export const SPACE_ENERGY_VASTU: Record<string, SpaceEnergyProfile> = {
  industrial: {
    eyebrow: "Advanced Industrial Energy Vastu",
    headline: "Transform Your Industrial Space. Balance Its Energy. Enhance Its Potential.",
    subheadline:
      "A Five-Step Advanced Energy Vastu Technology for Industrial Growth, Operational Balance and Long-Term Prosperity.",
    introParagraphs: [
      "An industry's success is not determined by machinery, technology and infrastructure alone. The planning of space, directional alignment, structural balance and the energy environment also deserve careful attention.",
      "At Natural Vastu, we combine traditional Vastu principles, advanced energy assessment techniques and practical industrial space planning to create a balanced working environment. We assess the entrance, investigate underground energy influences, analyse the industrial structure, identify planning irregularities and work towards balancing the building's energy environment.",
    ],
    closingHighlight:
      "Our objective is to help industries create a more harmonious, organised and balanced space that supports productivity, operational efficiency and sustainable growth.",
    whyHeading: "Why Advanced Industrial Energy Vastu?",
    whyIntro:
      "Every industrial building has a unique layout, purpose, structural design and energy environment. Incorrect directional planning, unsuitable machinery placement, structural irregularities and certain underground environmental influences may require special attention during assessment.",
    whyPoints: [
      "Supporting better industrial space utilisation",
      "Improving directional and functional alignment",
      "Identifying potential underground energy disturbances",
      "Optimising machinery and production-area placement",
      "Addressing structural Vastu irregularities without demolition",
      "Balancing the building's energy environment",
      "Creating a more harmonious working atmosphere",
      "Supporting long-term industrial development and expansion",
    ],
    whyQuote: "We don't just analyse directions. We assess the complete industrial space.",
    fiveStepHeading: "Our Five-Step Advanced Industrial Energy Vastu Technology",
    fiveSteps: [
      {
        number: "01",
        title: "Main Gate Energy Scanning",
        subtitle: "The Main Entrance: The First Point of Energy Assessment",
        description:
          "The main gate is an important element of industrial Vastu. Its direction, position and surrounding energy environment are assessed as the starting point of our analysis.",
        bullets: [
          "Main entrance directional assessment",
          "Main gate energy scanning",
          "Identification of relevant energy signals",
          "Assessment of the energy environment entering the premises",
          "Identification of areas requiring further investigation",
        ],
        objective:
          "To understand the entrance-related energy conditions and establish the direction for further investigation.",
      },
      {
        number: "02",
        title: "Underground Negative Energy Detection & Centre Point Identification",
        subtitle: "Detect. Locate. Analyse.",
        description:
          "Certain underground environmental and energy influences may affect the overall energy assessment of an industrial building. We use advanced scanning equipment and specialised assessment techniques to investigate four categories of underground negative energy influences.",
        bullets: [
          "Checking four types of underground negative energy influences",
          "Identifying relevant energy indications within the premises",
          "Tracing the location of identified energy influences",
          "Locating their respective centre points",
          "Mapping the identified points for further corrective action",
        ],
        objective:
          "To identify, locate and map the underground energy influences that require attention during the building's energy balancing process.",
      },
      {
        number: "03",
        title: "Industrial Structure & Space Surgery",
        subtitle: "Correct the Space. Without Demolition.",
        description:
          "Every industrial activity has different spatial requirements. Manufacturing, machinery, storage, administration and material movement must be planned according to the nature of the industry.",
        bullets: [
          "Industrial plot and building layout",
          "Manufacturing-area placement according to industrial requirements",
          "Machinery and production-line positioning",
          "Raw material and finished goods storage",
          "Office, administrative and staff areas",
          "Loading and unloading zones",
          "Electrical rooms, transformers and utility areas",
          "Water tanks, borewells and other structural elements",
          "Identification of incorrect construction and directional irregularities",
        ],
        spaceSurgeryNote:
          "Wherever possible, identified Vastu irregularities are addressed through our specialised Space Surgery Techniques. Instead of unnecessary demolition or major structural alterations, we focus on practical corrective solutions to improve functional and directional balance.",
        objective:
          "To make the existing industrial structure more aligned with its purpose through practical, non-demolition corrective measures wherever feasible.",
      },
      {
        number: "04",
        title: "Cosmic Energy Connection & Negative Energy Removal",
        subtitle: "Connect Your Building with Cosmic Energy.",
        description:
          "According to our Natural Vastu methodology, every building should maintain a balanced relationship with its surrounding environment and cosmic energy.",
        bullets: [
          "Assessing the building's overall energy environment",
          "Identifying areas requiring energy correction",
          "Applying specialised techniques to address identified negative energy influences",
          "Working towards a balanced connection with cosmic energy",
          "Enhancing the positive energy environment of the premises",
        ],
        objective:
          "To establish a more harmonious energy environment by addressing identified negative influences and supporting positive energy balance.",
      },
      {
        number: "05",
        title: "Advanced Energy Balancing & Final Verification",
        subtitle: "Balance. Enhance. Verify.",
        description:
          "The final stage focuses on bringing the entire industrial building into an overall energy balance using advanced equipment and specialised Natural Vastu techniques across the complete premises.",
        bullets: [
          "Advanced equipment-based energy assessment",
          "Overall building energy balancing",
          "Correction of identified energy irregularities",
          "Enhancement of the building's positive energy environment",
          "Final energy assessment after corrective measures",
          "Customer demonstration of the assessment process and observed changes",
        ],
        objective:
          "To complete the energy balancing process and demonstrate the assessment results transparently to the customer.",
      },
    ],
    offeringsHeading: "Our Industrial Vastu Services",
    offeringsIntro:
      "We provide comprehensive Industrial Vastu consultation and Advanced Energy Vastu solutions across sixteen assessment areas:",
    numberedServices: [
      "Industrial Plot Selection & Energy Assessment",
      "Factory Layout & Directional Planning",
      "Main Gate Energy Scanning",
      "Underground Negative Energy Assessment",
      "Centre Point Identification & Mapping",
      "Industrial Structure & Construction Analysis",
      "Production Line & Machinery Placement",
      "Raw Material & Finished Goods Storage Planning",
      "Office Cabin & Staff Area Placement",
      "Loading & Unloading Bay Planning",
      "Borewell, Water Tank & Water Element Placement",
      "Electrical Room, Transformer & Utility Area Assessment",
      "Industrial Space Surgery Without Demolition",
      "Cosmic Energy Connection & Balancing",
      "Complete Building Energy Enhancement",
      "Final Energy Assessment & Verification",
    ],
    industriesServed: {
      heading: "Industries We Serve",
      intro:
        "Our Industrial Energy Vastu solutions are designed for different types of industrial and commercial establishments.",
      items: [
        "Manufacturing & Production Units",
        "Factories & Industrial Plants",
        "Warehouses & Logistics Hubs",
        "Engineering & Fabrication Units",
        "Food Processing & Dairy Plants",
        "Pharmaceutical & Chemical Industries",
        "Textile & Garment Industries",
        "Automotive & Automobile Workshops",
        "Printing & Packaging Units",
        "Commercial Complexes & Business Centres",
        "New Industrial Projects & Expansion Units",
      ],
      note: "From small manufacturing facilities to large industrial establishments, every solution is planned according to the nature and requirements of the industry.",
    },
    whoHeading: "Who Should Choose Advanced Industrial Energy Vastu?",
    whoPoints: [
      "Entrepreneurs planning a new industrial setup",
      "Factory owners experiencing operational challenges",
      "Industrialists planning expansion or relocation",
      "Manufacturing units seeking better space utilisation",
      "Business owners concerned about their building's Vastu alignment",
      "Architects and industrial consultants",
      "Owners of existing factories seeking non-demolition Vastu solutions",
    ],
    processHeading: "Our Professional Consultation Process",
    processSubtitle: "A Complete Industrial Energy Vastu Assessment",
    processStages: [
      { title: "On-Site Visit", detail: "Detailed inspection of the industrial premises." },
      { title: "Layout & Structural Analysis", detail: "Assessment of directions, construction, machinery placement and functional areas." },
      { title: "Advanced Energy Scanning", detail: "Assessment of the main entrance and identified energy influences." },
      { title: "Detailed Vastu Report", detail: "Documentation of observations, identified irregularities and recommended corrective measures." },
      { title: "Implementation & Energy Balancing", detail: "Application of suitable Space Surgery and Advanced Energy Vastu techniques." },
      { title: "Final Verification", detail: "Post-correction assessment and explanation of the findings to the customer." },
    ],
    ctaHeadline: "Create a Balanced Industrial Environment with Natural Vastu",
    ctaTagline: "Better Space Planning. Advanced Energy Assessment. Practical Solutions. No Unnecessary Demolition.",
    ctaBullets: [
      "On-Site Industrial Visit",
      "Complete Layout & Energy Analysis",
      "Expert Vastu Report",
      "Advanced Energy Scanning",
      "Specialised Space Surgery",
      "Practical Corrective Solutions Without Demolition, Wherever Feasible",
    ],
    ctaBody:
      "Your industrial building is more than a physical structure. It is the space where people, machines, resources and business activities come together.",
    brandFooterTagline: "Balancing Spaces. Enhancing Energy. Supporting Growth.",
  },

  commercial: {
    eyebrow: "Advanced Commercial & Business Energy Vastu",
    headline: "Transform Your Business Space. Balance Its Energy. Create an Environment for Growth.",
    subheadline: "Your Business Deserves More Than Just a Perfect Location. It Deserves a Balanced Space.",
    introParagraphs: [
      "Running a successful business requires vision, strategy, dedication and the right decisions. Your office, showroom, commercial building or business centre is more than a physical structure: its layout, directions, entrance, construction and surrounding energy environment all deserve careful attention.",
      "Our Advanced Commercial & Business Energy Vastu combines traditional Vastu wisdom, specialised energy assessment techniques, practical space planning and advanced equipment-assisted energy balancing. We analyse your entire premises through our five-step process and recommend practical solutions, including Space Surgery techniques without unnecessary demolition.",
    ],
    closingHighlight:
      "Our objective is to create a balanced, harmonious and well-planned business environment that supports your business goals and long-term growth.",
    whyHeading: "Why Does Vastu Matter for Your Business?",
    whyIntro:
      "A business environment is a combination of people, activities, resources, infrastructure and space. The directional arrangement, entrance position, structural planning and energy environment of a commercial building are important considerations in Vastu.",
    whyPoints: [
      "Better utilisation of commercial space",
      "Directional alignment of business activities",
      "Assessment of main entrance energy",
      "Identification of selected underground energy influences",
      "Better placement of workstations and important business areas",
      "Identification of structural and construction irregularities",
      "Addressing identified negative energy influences",
      "Enhancing the overall positive energy environment",
      "Creating a more balanced and harmonious workplace",
    ],
    whyQuote: "Don't just arrange your business space. Understand and balance its complete environment.",
    fiveStepHeading: "Our Five-Step Advanced Business Energy Vastu Technology",
    fiveStepIntro:
      "Unlike conventional Vastu consultation that may focus primarily on directions and furniture placement, Natural Vastu follows a comprehensive five-step assessment and correction process.",
    fiveSteps: [
      {
        number: "01",
        title: "Main Gate Energy Scanning",
        subtitle: "Your Business Entrance: The First Point of Energy Assessment",
        description:
          "The main entrance is an important part of every commercial establishment. We assess the entrance direction, position and its energy environment using specialised scanning techniques.",
        bullets: [
          "Main gate directional analysis",
          "Advanced main entrance energy scanning",
          "Identification of relevant energy indications",
          "Assessment of entrance-related energy conditions",
          "Identification of areas requiring further investigation",
        ],
        objective: "To understand the entrance-related energy environment and identify the need for further assessment.",
      },
      {
        number: "02",
        title: "Underground Negative Energy Detection",
        subtitle: "Identify the Influences. Locate Their Centre Points.",
        description:
          "A commercial building may require an assessment of certain underground environmental and energy influences. Using specialised equipment and our methodology, we investigate four categories of underground negative energy influences.",
        bullets: [
          "Checking four types of underground negative energy influences",
          "Identifying relevant energy indications",
          "Tracing identified influences within the premises",
          "Locating their respective centre points",
          "Mapping the identified locations for corrective planning",
        ],
        objective:
          "To identify and map underground energy influences that require attention during the overall energy balancing process.",
      },
      {
        number: "03",
        title: "Commercial Structure Analysis & Space Surgery",
        subtitle: "Correct Your Space Without Unnecessary Demolition.",
        description:
          "Every business has different functional requirements. Workstations, management cabins, reception areas, meeting rooms, cash counters and utilities are analysed according to the nature of the business.",
        bullets: [
          "Commercial plot and building layout",
          "Main entrance and reception placement",
          "Owner's cabin and management seating",
          "Employee workstations",
          "Conference and meeting rooms",
          "Accounts and finance departments",
          "Cash counter and storage areas",
          "Customer waiting and interaction areas",
          "Pantry, washrooms and utility spaces",
          "Identification of incorrect construction and structural Vastu irregularities",
        ],
        spaceSurgeryNote:
          "If any structural or directional irregularity is identified, we explore practical corrective solutions through our specialised Space Surgery techniques without unnecessary demolition or major structural changes, wherever feasible.",
        objective:
          "To improve the functional and directional balance of the existing commercial space through practical corrective measures.",
      },
      {
        number: "04",
        title: "Cosmic Energy Connection & Negative Energy Removal",
        subtitle: "Connect Your Business Space with Cosmic Energy.",
        description:
          "According to the Natural Vastu methodology, a building should maintain a balanced relationship with its surrounding environment and cosmic energy.",
        bullets: [
          "Assessment of the complete building energy environment",
          "Identification of areas requiring energy correction",
          "Specialised techniques to address identified negative energy influences",
          "Working towards a balanced connection with cosmic energy",
          "Enhancing the positive energy environment throughout the premises",
        ],
        objective: "To create a more harmonious and balanced energy environment within your business premises.",
      },
      {
        number: "05",
        title: "Advanced Energy Balancing & Final Verification",
        subtitle: "Balance. Enhance. Verify.",
        description:
          "The final stage focuses on the overall energy balancing of your commercial building using advanced equipment and specialised Natural Vastu techniques across the entire premises.",
        bullets: [
          "Advanced equipment-assisted energy assessment",
          "Complete building energy balancing",
          "Correction of identified energy irregularities",
          "Enhancement of the positive energy environment",
          "Final assessment after corrective measures",
          "Demonstration of the assessment process and observed changes to the customer",
        ],
        objective: "To complete the energy balancing process and provide a transparent final assessment to the customer.",
      },
    ],
    offeringsHeading: "Our Commercial & Business Vastu Services",
    offeringsIntro:
      "We provide specialised Vastu and Advanced Energy Vastu consultation across six commercial sectors:",
    sectorCategories: [
      {
        title: "1. Corporate Offices",
        items: [
          "Office layout and directional planning",
          "Managing director and executive cabins",
          "Employee seating arrangements",
          "Conference and meeting rooms",
          "Reception and waiting areas",
        ],
      },
      {
        title: "2. Retail Shops & Showrooms",
        items: [
          "Main entrance assessment",
          "Product display and customer movement",
          "Cash counter placement",
          "Owner's seating and storage areas",
          "Overall commercial space assessment",
        ],
      },
      {
        title: "3. Business Centres & Commercial Complexes",
        items: [
          "Building layout and structural analysis",
          "Entrance and common-area assessment",
          "Commercial unit placement",
          "Utility and service-area planning",
          "Advanced Energy Vastu assessment",
        ],
      },
      {
        title: "4. Hotels, Restaurants & Hospitality",
        items: [
          "Reception and guest areas",
          "Kitchen and dining arrangements",
          "Management and staff areas",
          "Storage and utility placement",
          "Energy environment assessment",
        ],
      },
      {
        title: "5. Clinics, Hospitals & Healthcare Centres",
        items: [
          "Reception and patient waiting areas",
          "Doctor cabins and consultation rooms",
          "Treatment and diagnostic areas",
          "Staff and administrative areas",
          "Complete building energy assessment",
        ],
      },
      {
        title: "6. Educational & Professional Institutions",
        items: [
          "Administrative offices",
          "Classrooms and training areas",
          "Conference and staff rooms",
          "Reception and common spaces",
          "Directional and energy assessment",
        ],
      },
    ],
    whoHeading: "Who Can Benefit from Advanced Business Energy Vastu?",
    whoPoints: [
      "Business owners planning a new commercial establishment",
      "Entrepreneurs setting up a new office or showroom",
      "Existing businesses seeking Vastu assessment",
      "Commercial property owners and corporate office management",
      "Retail and showroom operators",
      "Business centres and commercial developers",
      "Owners planning expansion or relocation",
      "Architects and commercial interior planners",
    ],
    whoNote:
      "Whether you are starting a new business or operating an established organisation, our assessment is designed around your specific premises and requirements.",
    processHeading: "Our Professional Consultation Process",
    processSubtitle: "From Initial Assessment to Final Energy Verification",
    processStages: [
      { title: "On-Site Visit", detail: "Physical inspection of your commercial premises." },
      { title: "Layout & Structural Analysis", detail: "Detailed assessment of directions, construction and functional areas." },
      { title: "Five-Step Energy Assessment", detail: "Main gate scanning, underground energy investigation, structural analysis, cosmic energy connection and advanced energy balancing." },
      { title: "Expert Vastu Report", detail: "Detailed observations and practical corrective recommendations." },
      { title: "Implementation", detail: "Application of suitable Space Surgery and Advanced Energy Vastu techniques." },
      { title: "Final Verification", detail: "Post-correction assessment and customer demonstration." },
    ],
    ctaHeadline: "Your Business Space Deserves a Better Energy Environment",
    ctaTagline: "Five-Step Assessment. Advanced Equipment. Specialised Space Surgery. No Unnecessary Demolition.",
    ctaBullets: [
      "On-Site Visit & Building Assessment",
      "Complete Layout & Structural Analysis",
      "Advanced Energy Scanning",
      "Detailed Vastu Report",
      "Specialised Energy Correction & Space Surgery Without Unnecessary Demolition",
      "Final Energy Assessment & Verification",
    ],
    ctaBody:
      "Success is built through the right decisions, dedicated people, effective planning and a well-managed working environment.",
    brandFooterTagline: "Balancing Spaces. Enhancing Energy. Supporting Business Growth.",
  },

  residential: {
    eyebrow: "Advanced Residential Energy Vastu",
    headline: "Transform Your Home. Balance Its Energy. Create a Space That Supports Your Life.",
    subheadline: "Your Home Is More Than Just a Building. It Is the Space Where Life Happens.",
    introParagraphs: [
      "Your home is where you relax, spend time with your family, build relationships and create memories. At Natural Vastu, we believe that residential Vastu should go beyond conventional directional advice.",
      "Our Advanced Residential Energy Vastu combines traditional Vastu wisdom, specialised energy assessment techniques, practical space planning and advanced equipment-assisted energy balancing. Whether you live in an independent house, bungalow, apartment or rented property, our approach is designed around your home's structure and requirements.",
    ],
    closingHighlight:
      "Our objective is to create a balanced, harmonious and positive living environment through Advanced Energy Vastu techniques, without unnecessary demolition.",
    whyHeading: "Why Does Vastu Matter for Your Home?",
    whyIntro:
      "A home is a combination of five natural elements, architectural arrangements, directions and the surrounding environment. Maintaining harmony among these elements and the spatial arrangement of a building is important in traditional Vastu.",
    whyPoints: [
      "Assessing the directional alignment of your home",
      "Understanding the energy environment of the premises",
      "Identifying selected underground energy influences",
      "Locating structural and directional irregularities",
      "Improving the arrangement of residential spaces",
      "Addressing identified negative energy influences",
      "Enhancing the overall positive energy environment",
      "Creating a harmonious and comfortable living space",
      "Providing practical solutions without unnecessary demolition",
    ],
    whyQuote: "We don't just check the directions of your home. We assess its complete energy environment.",
    fiveStepHeading: "Our Five-Step Advanced Residential Energy Vastu Technology",
    fiveStepIntro:
      "At Natural Vastu, we follow a specialised five-step process that goes beyond conventional residential Vastu consultation. Each stage focuses on a different aspect of your home's structure, energy environment and overall balance.",
    fiveSteps: [
      {
        number: "01",
        title: "Main Gate Energy Scanning",
        subtitle: "Your Main Entrance: The First Point of Energy Assessment",
        description:
          "The main entrance is one of the most important elements of residential Vastu. Its direction, position and surrounding environment are assessed as the starting point of our Advanced Energy Vastu process.",
        bullets: [
          "Main gate directional analysis",
          "Advanced main entrance energy scanning",
          "Assessment of entrance-related energy indications",
          "Identification of relevant energy conditions",
          "Determining areas requiring further investigation",
        ],
        objective: "To assess the main entrance and understand the energy conditions associated with the entry point of your home.",
      },
      {
        number: "02",
        title: "Underground Negative Energy Detection & Centre Point Identification",
        subtitle: "Detect. Locate. Analyse.",
        description:
          "Certain underground environmental and energy influences may require attention during the assessment of a residential building. Using specialised scanning equipment, we investigate four categories of underground negative energy influences.",
        bullets: [
          "Checking four types of underground negative energy influences",
          "Identifying relevant energy indications within the home",
          "Tracing identified influences across the premises",
          "Locating their respective centre points",
          "Mapping the identified locations for corrective action",
        ],
        objective: "To identify and map underground energy influences that require attention during the home's energy balancing process.",
      },
      {
        number: "03",
        title: "Residential Structure Analysis & Space Surgery",
        subtitle: "Correct Your Home Without Unnecessary Demolition.",
        description:
          "Every home has a unique structure and functional arrangement. Bedrooms, kitchen, bathrooms, living areas and utilities are assessed according to traditional Vastu principles and occupant requirements.",
        bullets: [
          "Plot and building layout analysis",
          "Main entrance position and direction",
          "Living room and family sitting area",
          "Master bedroom and other bedrooms",
          "Kitchen and cooking area",
          "Bathrooms and toilets",
          "Pooja room and meditation area",
          "Staircase and central space (Brahmasthan)",
          "Water tanks, borewell and underground water elements",
          "Windows, ventilation and natural lighting",
          "Identification of incorrect construction and directional irregularities",
        ],
        spaceSurgeryNote:
          "Through our specialised Space Surgery Techniques, we address structural and directional irregularities without unnecessary demolition, making it especially helpful for existing houses, ready-to-move apartments, multi-storey flats and rented homes.",
        objective:
          "To improve the directional and functional balance of your existing home through specialised non-demolition corrective techniques wherever feasible.",
      },
      {
        number: "04",
        title: "Cosmic Energy Connection & Negative Energy Removal",
        subtitle: "Connect Your Home with Cosmic Energy.",
        description:
          "According to the Natural Vastu methodology, a residential building should maintain a balanced relationship with its surrounding environment and cosmic energy.",
        bullets: [
          "Assessment of the complete home's energy environment",
          "Identification of areas requiring energy correction",
          "Specialised techniques to address identified negative energy influences",
          "Working towards a balanced connection with cosmic energy",
          "Enhancing the positive energy environment of the premises",
        ],
        objective:
          "To create a more harmonious residential environment by addressing identified negative influences and supporting overall energy balance.",
      },
      {
        number: "05",
        title: "Advanced Energy Balancing & Final Verification",
        subtitle: "Balance. Enhance. Verify.",
        description:
          "The final stage focuses on bringing the complete home into an overall energy balance across the entire premises rather than treating rooms or directions in isolation.",
        bullets: [
          "Advanced equipment-assisted energy assessment",
          "Complete home energy balancing",
          "Correction of identified energy irregularities",
          "Enhancement of the positive energy environment",
          "Final assessment after corrective measures",
          "Customer demonstration of the assessment process and observed changes",
        ],
        objective: "To complete the energy balancing process and demonstrate the final assessment transparently to the homeowner.",
      },
    ],
    offeringsHeading: "Our Residential Vastu Services",
    offeringsIntro:
      "We provide comprehensive residential Vastu consultation and Advanced Energy Vastu solutions for every stage and type of home:",
    sectorCategories: [
      {
        title: "1. Independent Houses & Bungalows",
        items: [
          "Plot selection and directional assessment",
          "Building layout and structural analysis",
          "Room placement and directional planning",
          "Main gate energy scanning",
          "Complete residential energy assessment",
        ],
      },
      {
        title: "2. Apartments & Flats",
        items: [
          "Flat entrance assessment",
          "Bedroom, kitchen and bathroom placement",
          "Structural and directional irregularity analysis",
          "Underground energy investigation",
          "Non-demolition Vastu remedies",
        ],
      },
      {
        title: "3. New Home Construction",
        items: [
          "Plot energy assessment",
          "Architectural layout consultation",
          "Directional planning",
          "Room and utility placement",
          "Pre-construction Vastu guidance",
        ],
      },
      {
        title: "4. Existing Residential Properties",
        items: [
          "Complete home Vastu assessment",
          "Structural irregularity identification",
          "Advanced energy scanning",
          "Specialised Space Surgery",
          "Complete building energy balancing",
        ],
      },
      {
        title: "5. Rented Homes",
        items: [
          "Practical Vastu assessment",
          "Furniture and space arrangement guidance",
          "Non-invasive corrective solutions",
          "Energy environment assessment",
          "Remedies without structural modifications",
        ],
      },
    ],
    whoHeading: "Who Should Choose Advanced Residential Energy Vastu?",
    whoPoints: [
      "Families planning to build a new home",
      "Homeowners purchasing a new house or apartment",
      "Families living in existing residential properties",
      "People shifting into a new home",
      "Owners of properties with structural Vastu irregularities",
      "Apartment and bungalow owners",
      "People looking for Vastu solutions without demolition",
      "Homeowners seeking a complete energy assessment of their property",
    ],
    whoNote:
      "Whether your home is newly constructed or several years old, our assessment is planned according to its actual structure and requirements.",
    processHeading: "Our Professional Consultation Process",
    processSubtitle: "A Complete Home Energy Vastu Assessment",
    processStages: [
      { title: "Initial Consultation", detail: "Understanding your home, its layout and your requirements." },
      { title: "On-Site Visit", detail: "Physical inspection of the residential premises." },
      { title: "Layout & Structural Analysis", detail: "Assessment of directions, room placement and construction." },
      { title: "Five-Step Energy Assessment", detail: "Main gate scanning, underground energy investigation, structural analysis, cosmic energy connection and advanced energy balancing." },
      { title: "Expert Vastu Report", detail: "Detailed observations and practical corrective recommendations." },
      { title: "Implementation", detail: "Application of suitable Space Surgery and Advanced Energy Vastu techniques." },
      { title: "Final Verification", detail: "Post-correction assessment and explanation of the findings to the homeowner." },
    ],
    ctaHeadline: "Make Your Home a Balanced & Harmonious Living Space",
    ctaTagline: "Five-Step Assessment. Advanced Energy Scanning. Specialised Space Surgery. No Unnecessary Demolition.",
    ctaBullets: [
      "On-Site Home Visit",
      "Complete Layout & Structural Analysis",
      "Main Gate Energy Scanning",
      "Underground Energy Investigation",
      "Detailed Vastu Report",
      "Specialised Space Surgery & Advanced Energy Balancing",
      "Final Energy Assessment & Verification",
    ],
    ctaBody:
      "Your home is where your family's everyday life unfolds. Explore a specialised approach that combines traditional Vastu knowledge, advanced equipment and practical corrective techniques.",
    brandFooterTagline: "Balancing Homes. Enhancing Energy. Supporting Harmonious Living.",
  },

  "plot-property": {
    eyebrow: "Advanced Plot & Land Energy Vastu",
    headline: "Assess Your Land Before Construction. Plan Directions and Energy from the Ground Up.",
    subheadline: "A Pre-Construction Vastu & Five-Step Energy Evaluation for Open Plots and Development Sites.",
    introParagraphs: [
      "Evaluating a plot before purchase or architectural design lets you plan main access gates, functional zones, water elements and building massing in natural directional alignment.",
      "At Natural Vastu, we combine classical land and plot evaluation (shape, road alignment, slope, soil context and true compass bearings) with our Five-Step Advanced Energy Vastu scanning and four-category underground energy investigation.",
    ],
    closingHighlight:
      "Our objective is to guide buyers, families, business owners and architects with clear pre-construction Vastu clarity before permanent structures are built.",
    whyHeading: "Why Evaluate a Plot Before Construction?",
    whyIntro:
      "Once foundations, borewells and columns are built, changes become costly. Pre-construction assessment identifies directional strengths and underground energy factors while everything is still flexible on paper.",
    whyPoints: [
      "Compass verification of true road and plot orientation",
      "Evaluation of plot geometry, cuts, extensions and natural slope",
      "Four-category underground negative energy investigation and mapping",
      "Guidance on main entrance gate, borewell, water storage and building footprint",
      "Pre-design coordination with your architect and structural engineer",
      "Clear comparison when choosing between multiple candidate plots",
    ],
    whyQuote: "Good building Vastu starts before the first foundation line is marked on the ground.",
    fiveStepHeading: "Applying the Five-Step Energy Vastu Process to Plots",
    fiveSteps: [
      {
        number: "01",
        title: "Approach & Gate Zone Energy Scanning",
        subtitle: "Road Alignment & Entry Assessment",
        description:
          "Assesses surrounding roads, neighbouring structures and entry-zone directions to locate the most suitable main gate alignment.",
        bullets: [
          "True compass measurement along front and side roads",
          "Entry zone scanning for proposed residential, commercial or industrial gates",
          "Review of T-junction (Vedha) or street-focus factors",
        ],
        objective: "To determine the most harmonious entry placement before boundary walls and gates are built.",
      },
      {
        number: "02",
        title: "Underground Negative Energy Detection & Centre Point Mapping",
        subtitle: "Detect. Locate. Map Before Excavation.",
        description:
          "Investigates four categories of underground negative energy influences on the open site prior to architectural zoning.",
        bullets: [
          "Scanning across the plot perimeter and central buildable footprint",
          "Locating and mapping identified centre points",
          "Guiding safe placement of open courts, water elements and structural loads",
        ],
        objective: "To identify underground energy factors while building layouts can still adapt smoothly.",
      },
      {
        number: "03",
        title: "Plot Geometry, Zoning & Architectural Layout Guidance",
        subtitle: "Plan the Structure Cleanly from Day One",
        description:
          "Establishes directional zones for living rooms, kitchens, bedrooms, machinery bays, offices, electrical utilities and open setbacks.",
        bullets: [
          "Plot shape, squareness, cuts and extensions",
          "Natural ground slope and drainage orientation",
          "Preliminary zoning grid for residential, commercial or industrial master plans",
        ],
        objective: "To give your architect an integrated Vastu directional brief prior to drafting.",
      },
      {
        number: "04",
        title: "Site Energy Connection & Corrective Planning",
        subtitle: "Harmonising Land & Surroundings",
        description:
          "Addresses identified site irregularities or surrounding influences through practical boundary, landscape and non-structural planning.",
        bullets: [
          "Addressing road-focus or cut-corner imbalances on site",
          "Integrating water, earth and open-space proportions cleanly",
        ],
        objective: "To balance the site's overall energy relationship with its surroundings.",
      },
      {
        number: "05",
        title: "Layout Review & Final Pre-Construction Verification",
        subtitle: "Verify Architectural Drawings Before Work Starts",
        description:
          "Reviews the completed architectural floor plan alongside initial site readings so implementation stays aligned.",
        bullets: [
          "Final cross-check of architectural blueprint bearings",
          "Confirmation of gate, staircase, water and primary room zones",
          "Transparent walkthrough with the owner and design team",
        ],
        objective: "To confirm full Vastu alignment before construction begins.",
      },
    ],
    offeringsHeading: "Plot & Pre-Construction Assessment Scope",
    offeringsIntro: "Designed for residential plots, commercial sites and industrial land parcels:",
    numberedServices: [
      "Pre-Purchase Plot Comparison & Suitability Briefing",
      "True North & Road Orientation Verification",
      "Plot Shape, Cuts, Extensions & Slope Assessment",
      "Four-Category Underground Negative Energy Scanning",
      "Main Gate, Borewell & Underground Tank Placement",
      "Architect Brief & Preliminary Zone Layout",
    ],
    whoHeading: "Who Should Book a Plot Assessment?",
    whoPoints: [
      "Families comparing or finalizing a residential plot",
      "Commercial developers acquiring showroom or office sites",
      "Industrialists selecting factory land prior to master planning",
      "Architects seeking pre-design directional and energy alignment",
    ],
    processHeading: "How a Plot Evaluation Works",
    processSubtitle: "From Site Inspection to Architectural Blueprint Readiness",
    processStages: [
      { title: "Site & Map Sharing", detail: "Share site dimensions, location and proposed construction purpose." },
      { title: "On-Site Inspection", detail: "Compass measurement, surroundings check and underground energy scan." },
      { title: "Zoning & Architectural Guidance", detail: "Detailed directional zone layout for gate, rooms, utilities and water." },
      { title: "Drawing Verification", detail: "Follow-up review once your architect prepares the floor plan." },
    ],
    ctaHeadline: "Start Your Building Project with Ground-Up Clarity",
    ctaTagline: "Compass-Verified Orientation. Underground Energy Scan. Pre-Design Vastu Guidance.",
    ctaBullets: [
      "On-Site Plot Inspection",
      "Compass & Road Alignment Study",
      "Underground Energy Investigation",
      "Architectural Zone Briefing",
    ],
    ctaBody:
      "Reviewing land prior to purchase or design avoids structural compromises later and gives your project a clear directional foundation.",
    brandFooterTagline: "Balancing Spaces. Enhancing Energy. Supporting Growth.",
  },
};

export interface ExpertiseArea {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  note?: string;
  disclaimer?: string;
}

export const SEVEN_CHAKRAS = [
  "1. Root Chakra (Muladhara)",
  "2. Sacral Chakra (Swadhisthana)",
  "3. Solar Plexus Chakra (Manipura)",
  "4. Heart Chakra (Anahata)",
  "5. Throat Chakra (Vishuddha)",
  "6. Third Eye Chakra (Ajna)",
  "7. Crown Chakra (Sahasrara)",
] as const;

export const PHOTO_GEMSTONE_STEPS = [
  "Share your recent clear photograph.",
  "Provide the relevant personal or astrological details requested.",
  "Our team reviews the information using the applicable assessment methodology.",
  "Receive personalised gemstone recommendations.",
  "Get guidance regarding gemstone selection and suitable usage.",
] as const;

export const EXPERTISE_AREAS: readonly ExpertiseArea[] = [
  {
    number: "01",
    slug: "vastu-consultation",
    title: "Vastu Consultation",
    subtitle: "Traditional Vastu Shastra for Balanced Spaces",
    description:
      "Vastu consultation focuses on the planning and assessment of residential, commercial and industrial properties according to traditional Vastu principles.",
    points: [
      "Residential Vastu for houses, flats, apartments and bungalows",
      "Commercial Vastu for shops, offices, showrooms and business complexes",
      "Industrial Vastu for factories, manufacturing units and warehouses",
      "Plot Vastu before purchasing or starting construction",
      "Directional and structural analysis",
      "Main entrance, kitchen, bedroom, staircase and functional-area assessment",
      "Vastu recommendations for new construction and existing properties",
    ],
    note: "Our approach focuses on practical recommendations and avoiding unnecessary structural changes wherever feasible.",
  },
  {
    number: "02",
    slug: "advanced-energy-vastu",
    title: "Advanced Energy Vastu",
    subtitle: "Beyond Traditional Vastu: An Advanced Five-Step Energy Assessment",
    description:
      "Advanced Energy Vastu is our specialised methodology that combines Vastu assessment with equipment-assisted energy scanning and balancing techniques for Residential, Commercial, Industrial properties and Plots.",
    points: [
      "Step 1: Main Gate Energy Scanning: assessment of the main entrance and energy indications",
      "Step 2: Underground Negative Energy Detection & Centre Point Identification across four categories",
      "Step 3: Structure Analysis & Space Surgery without unnecessary demolition wherever feasible",
      "Step 4: Cosmic Energy Connection & Negative Energy Removal across the premises",
      "Step 5: Advanced Energy Balancing & Final Verification with transparent client walkthrough",
    ],
  },
  {
    number: "03",
    slug: "advanced-vastu",
    title: "Advanced Vastu",
    subtitle: "A Comprehensive Approach to Property Assessment & Correction",
    description:
      "Advanced Vastu brings together detailed property analysis, directional assessment, structural planning and specialised corrective recommendations for clients seeking a deeper evaluation.",
    points: [
      "Detailed directional analysis",
      "Plot shape, dimensions and slope assessment",
      "Building layout and functional-area planning",
      "Main entrance and surrounding-area assessment",
      "Identification of structural and planning irregularities",
      "Space Surgery and practical correction planning",
      "Vastu planning before construction and improvement recommendations for existing properties",
    ],
  },
  {
    number: "04",
    slug: "body-scanning",
    title: "Body Scanning",
    subtitle: "Individual Energy Assessment Through Scanning Technology",
    description:
      "We offer body scanning as a specialised service using available scanning equipment and our assessment methodology to evaluate selected body-related energy parameters.",
    points: [
      "Individual body scanning session",
      "Review of available scanning readings",
      "Explanation of the assessment results",
      "Personalised energy-related guidance",
      "Recommendations for suitable follow-up sessions, where appropriate",
    ],
    disclaimer:
      "Body scanning offered through energy assessment equipment is not a medical diagnosis or a substitute for clinical tests or professional medical advice.",
  },
  {
    number: "05",
    slug: "gemstone-scanning",
    title: "Gemstone Scanning",
    subtitle: "Personalised Gemstone Assessment",
    description:
      "Gemstone scanning is offered as a specialised assessment service to evaluate and compare gemstones using our available scanning method before making a selection.",
    points: [
      "Gemstone scanning and assessment",
      "Review of gemstone-related scanning indications",
      "Comparison of available gemstones",
      "Personalised gemstone recommendations",
      "Guidance regarding gemstone suitability",
    ],
  },
  {
    number: "06",
    slug: "gemstone-selection-by-photo",
    title: "Gemstone Selection by Photo",
    subtitle: "Personalised Gemstone Guidance Without Visiting in Person",
    description:
      "Our remote photo-based gemstone selection service offers a convenient way to receive personalised gemstone guidance from any location by sharing your photograph and birth/personal details.",
    points: [...PHOTO_GEMSTONE_STEPS],
  },
  {
    number: "07",
    slug: "seven-chakras-healing-aura-scanner",
    title: "Seven Chakras Healing Through Aura Scanner",
    subtitle: "Chakra Assessment & Personalised Energy Guidance",
    description:
      "We offer a specialised seven-chakra assessment service using Aura Scanner technology across all seven traditional chakra centres, paired with personalised balancing guidance.",
    points: [
      "Assessment of the seven chakra centres (Muladhara through Sahasrara)",
      "Review of available aura scanner readings",
      "Explanation of chakra-related assessment results",
      "Personalised chakra-balancing guidance and recommended sessions",
      "Follow-up assessment, if required",
    ],
    disclaimer:
      "Our approach draws upon traditional chakra concepts and equipment-assisted assessment. Aura scanner readings are not medical or psychological diagnoses.",
  },
  {
    number: "08",
    slug: "astro-vastu-services",
    title: "Astro Vastu Services",
    subtitle: "Integrating Astrology with Vastu Guidance",
    description:
      "Astro Vastu brings together traditional astrological interpretation and Vastu principles to consider the individual's birth chart alongside property layout requirements.",
    points: [
      "Horoscope-based Vastu consultation",
      "Astrological guidance related to property matters",
      "Personalised Vastu recommendations",
      "Guidance for selecting suitable property or land",
      "Astrological considerations for construction planning",
      "Combined astrology and Vastu consultation",
    ],
  },
  {
    number: "09",
    slug: "astrological-consultation-parashara",
    title: "Astrological Consultation: Parashara System",
    subtitle: "Traditional Vedic Astrology Consultation",
    description:
      "Astrological consultation based on the classical Parashara system of Vedic astrology, interpreting birth charts and planetary cycles through traditional Jyotish principles.",
    points: [
      "Birth chart analysis (Janma Kundali)",
      "Lagna and planetary position analysis",
      "House-wise horoscope interpretation",
      "Planetary strengths and influences",
      "Mahadasha, Antardasha and Transit (Gochar) analysis",
      "Career, professional, marriage, relationship and education guidance",
      "Traditional astrological remedies",
    ],
  },
  {
    number: "10",
    slug: "nadi-astrology",
    title: "Nadi Astrology",
    subtitle: "Exploring Life Patterns Through Nadi Astrology",
    description:
      "Nadi Astrology follows distinctive interpretative methods focusing on understanding life patterns, planetary combinations and relevant karmic indications.",
    points: [
      "Personal life-related guidance",
      "Career and professional matters",
      "Marriage and family-related questions",
      "Important life phases",
      "Planetary and karmic interpretations according to the Nadi approach",
      "Traditional remedial guidance",
    ],
  },
  {
    number: "11",
    slug: "hastrekha-consultation-remedies",
    title: "Hastrekha Consultation & Remedies",
    subtitle: "Traditional Palmistry-Based Guidance",
    description:
      "Hastrekha Shastra interprets the lines, mounts and features of the palm, offering palmistry-based observations and traditional remedial suggestions.",
    points: [
      "Palm line analysis and study of major palm lines",
      "Mount and hand-shape interpretation",
      "Traditional palmistry-based personality observations",
      "Career and life-direction guidance",
      "Traditional remedial suggestions",
    ],
    disclaimer:
      "Consultation is based on traditional Hastrekha principles and should be considered a guidance practice rather than a scientifically established prediction.",
  },
];

export const EXPERTISE_WHY_CHOOSE = [
  "Multiple specialised consultation services under one platform",
  "Traditional Vastu and Jyotish knowledge",
  "Advanced equipment-assisted assessment methods",
  "Specialised Five-Step Advanced Energy Vastu Technology",
  "Space Surgery approach for practical property corrections",
  "Personalised consultation and recommendations",
  "In-person and selected remote consultation services",
] as const;
