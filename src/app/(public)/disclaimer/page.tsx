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

// Unsplash licence; details in docs/IMAGE_ASSET_INVENTORY.md.
const credits = [
  { title: "Open brass compass", author: "Chris Lawton", id: "4ozvhBh2LoY" },
  { title: "Brass compass on cloth", author: "focal insight photography", id: "kHLfwJ252yY" },
  { title: "Antique compass dial", author: "Luella Wong", id: "9CyTsG4GpjU" },
  { title: "Red earth", author: "engin akyurt", id: "in8CoZMm8io" },
  { title: "Water rings", author: "Jo Szczepanska", id: "Zo6KoEAVF_k" },
  { title: "Clay diya", author: "Sonika Agarwal", id: "SqeJSuNUwIg" },
  { title: "Cloth in air", author: "Bharath Kumar", id: "h-tSpD7gWyg" },
  { title: "Sky", author: "Sonny Mauricio", id: "kIr8e-01eAw" },
  { title: "Dial at Jantar Mantar", author: "Ravi Kumar Meena", id: "0k3ohtAd7DU" },
  { title: "Marble scales at Jantar Mantar", author: "Ibrahim Rifath", id: "bWt9MtW1PT4" },
  { title: "Carved stone ceiling", author: "Vikramaditya Singh Rathore", id: "5b8kEcuAjoM" },
  { title: "Pigments", author: "Nina Luong", id: "bj0J8RftIK4" },
  { title: "Terracotta lamps", author: "VD Photography", id: "CHNCCEnC74A" },
  { title: "Palm-leaf manuscripts", author: "Jepretualang", id: "Dzqq4IOXToA" },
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
          heading: "4. Photographs and drawings",
          body: (
            <>
              <p>
                Photographs of instruments, materials and places are illustrative. Floor plans and
                diagrams are drawn for teaching. None of them shows a client&apos;s property. The
                photographs below are used under the{" "}
                <a
                  href="https://unsplash.com/license"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Unsplash licence
                </a>
                .
              </p>
              <ul className="type-small mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {credits.map((credit) => (
                  <li key={credit.id}>
                    <a
                      href={`https://unsplash.com/photos/${credit.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkClass} inline-block py-1`}
                    >
                      {credit.title}
                    </a>{" "}
                    by {credit.author}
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
