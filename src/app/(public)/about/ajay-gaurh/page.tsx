import type { Metadata } from "next";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { getWebsiteSettings } from "@/data/static-site";
import { founderSpecializations, founderStatement } from "@/data/founder";

export const metadata: Metadata = {
  title: "Ajay Gaurh, Astrologer and Vastu Consultant",
  description:
    "Profile of Ajay Gaurh (MCA, Computer Engineer), Astrologer and Vastu Consultant in Kanpur, practising since 2005.",
  alternates: { canonical: "/about/ajay-gaurh" },
};

export default function FounderProfilePage() {
  const settings = getWebsiteSettings();
  const facts = [
    ["Qualification", settings.founder_qualification],
    ["Practising since", String(settings.journey_start_year)],
    ["Experience", `${settings.experience_years_label} years`],
    ["Teaching experience", "8+ years, offline and online classes"],
    ["Location", `${settings.city}, ${settings.state}`],
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: settings.founder_name,
          jobTitle: settings.founder_profession,
          worksFor: { "@type": "Organization", name: settings.company_name },
          knowsAbout: founderSpecializations,
        }}
      />
      <section className="border-b border-line bg-white">
        <Container className="pt-5 pb-12 lg:pt-7 lg:pb-20">
          <Breadcrumbs
            items={[{ label: "About", href: "/about" }, { label: settings.founder_name }]}
          />
          <div className="mt-6 grid items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="border border-line bg-ivory p-3">
                <Photo
                  src="/images/founder-ajay-gaurh.jpg"
                  alt="Portrait of Ajay Gaurh"
                  priority
                  sizes="(min-width: 1024px) 440px, 100vw"
                  className="aspect-[4/5]"
                  imageClassName="object-[50%_15%]"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="eyebrow mb-3 text-teal">Founder Profile</p>
              <h1 className="type-page">{settings.founder_name}</h1>
              <p className="mt-2 text-lg font-medium text-teal">{settings.founder_profession}</p>
              <blockquote className="type-sub mt-6 max-w-[38ch] border-l-2 border-teal pl-5 font-medium text-ink">
                &ldquo;{founderStatement}&rdquo;
              </blockquote>
              <dl className="mt-8 max-w-xl border-t border-line">
                {facts.map(([label, value]) => (
                  <div
                    key={label}
                    className="type-small grid grid-cols-[2fr_3fr] gap-4 border-b border-line py-3.5"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href="/book-consultation" className="w-full sm:w-auto">
                  Book a Consultation
                </LinkButton>
                <LinkButton href="/about" variant="secondary" className="w-full sm:w-auto">
                  About Natural Vastu
                </LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="ivory" className="border-b border-line">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="border-t-2 border-teal pt-6">
            <p className="eyebrow text-teal">Consultancy</p>
            <h2 className="type-sub mt-2">Spaces and floor-plan advisory</h2>
            <p className="mt-3 max-w-[56ch] text-muted">
              He advises on residential homes, offices, retail spaces, industrial units and land,
              reading each plan through traditional zones and the practical ways people occupy the
              building.
            </p>
            <TextLink href="/services" className="mt-5">
              View consultancy services
            </TextLink>
          </div>
          <div className="border-t-2 border-teal pt-6">
            <p className="eyebrow text-teal">Education</p>
            <h2 className="type-sub mt-2">Structured Vastu and Astrology courses</h2>
            <p className="mt-3 max-w-[56ch] text-muted">
              His classes cover Vedic, Modern and Scientific Vastu perspectives alongside Parashari,
              Bhrigu Nandi Nadi and Nakshatra Nadi case studies for both beginners and consultants.
            </p>
            <TextLink href="/courses" className="mt-5">
              Explore course modules
            </TextLink>
          </div>
        </div>
      </Section>

      <Section tone="stone">
        <h2 className="type-sub">Core specializations</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {founderSpecializations.map((item) => (
            <li key={item} className="border border-line bg-white px-5 py-4 text-sm font-semibold">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <ConsultationCta />
    </>
  );
}
