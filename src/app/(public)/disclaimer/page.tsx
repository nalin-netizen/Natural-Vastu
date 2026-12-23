import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/LegalPage";
import { getWebsiteSettings } from "@/data/static-site";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Consultancy Disclaimer | Natural Vastu",
  description:
    "Advisory disclaimer clarifying that traditional Vastu Shastra and Astrology guidance does not guarantee outcomes or replace professional building advice.",
  path: "/disclaimer",
});

const linkClass = "text-teal underline underline-offset-4";

// Attribution required by the licences recorded in docs/IMAGE_ASSET_INVENTORY.md.
const credits = [
  {
    title: "Brass compass",
    author: "Jacek Halicki",
    source: "https://commons.wikimedia.org/wiki/File:2016_Busola.JPG",
    licence: "CC BY-SA 4.0",
    licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    title: "Brass dividers",
    author: "Alvesgaspar",
    source: "https://commons.wikimedia.org/wiki/File:Navigational_compass.jpg",
    licence: "CC BY-SA 3.0",
    licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    title: "Open meadow",
    author: "Shadowmeld Photography",
    source: "https://commons.wikimedia.org/wiki/File:Green_Meadows_Landscape_PLC-LS-3.jpg",
    licence: "CC BY-SA 4.0",
    licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
];

export default function DisclaimerPage() {
  const settings = getWebsiteSettings();

  return (
    <LegalPage
      title="Consultancy disclaimer"
      description="What traditional Vastu and Astrology guidance is, and what it is not."
      sections={[
        {
          heading: "1. Traditional knowledge and guidance",
          body: `Vastu Shastra and Vedic Astrology consultations offered by ${settings.company_name} and ${settings.founder_name} are rooted in traditional Indian knowledge systems and practical spatial observation. They are advisory in nature and are not presented as scientifically established medical, psychological, financial, or engineering treatments.`,
        },
        {
          heading: "2. No guaranteed outcomes",
          body: `${settings.company_name} does not make guarantees or promises regarding health, financial returns, career progression, relationships, or business results. Any remedies, layout suggestions, or Vastu products are recommended solely as traditional consultancy guidance.`,
        },
        {
          heading: "3. Architectural and structural safety",
          body: "Consultations do not replace licensed structural engineers, civil architects, municipal building regulations, or legal due diligence. Clients must consult qualified structural professionals before undertaking any physical building alterations.",
        },
        {
          heading: "4. Photographs",
          body: (
            <>
              <p>
                Pictures of buildings, interiors and tools on this website are illustrative. They
                do not show client projects.
              </p>
              <ul className="mt-4 space-y-2">
                {credits.map((credit) => (
                  <li key={credit.source}>
                    <a href={credit.source} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {credit.title}
                    </a>{" "}
                    by {credit.author},{" "}
                    <a href={credit.licenceHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {credit.licence}
                    </a>
                    , cropped and resized.
                  </li>
                ))}
              </ul>
            </>
          ),
        },
      ]}
    />
  );
}
