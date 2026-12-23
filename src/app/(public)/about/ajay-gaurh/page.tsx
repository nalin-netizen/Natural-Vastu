import type { Metadata } from "next";
import Link from "next/link";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Container, Section, SplitSection } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { getWebsiteSettings, listArticles } from "@/data/static-site";
import { founderSpecializations, founderStatement } from "@/data/founder";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { founderPersonSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Ajay Gaurh | Astrologer & Vastu Consultant in Kanpur",
  description:
    "Profile of Ajay Gaurh (MCA, Computer Engineer), Astrologer and Vastu Consultant at Natural Vastu Kanpur, practising since 2005 with 8+ years teaching.",
  path: "/about/ajay-gaurh",
  image: "/images/founder-ajay-gaurh.jpg",
  imageAlt: "Ajay Gaurh, Astrologer and Vastu Consultant",
});

export default function FounderProfilePage() {
  const settings = getWebsiteSettings();
  const articles = listArticles();
  const facts = [
    ["Qualification", settings.founder_qualification],
    ["Practising since", String(settings.journey_start_year)],
    ["Experience", `${settings.experience_years_label} years`],
    ["Teaching experience", "8+ years, offline and online classes"],
    ["Location", `${settings.city}, ${settings.state}`],
  ];

  return (
    <>
      <JsonLd data={founderPersonSchema()} />
      <section data-tone="white" className="bg-white">
        <Container className="pt-5 pb-12 lg:pt-6 lg:pb-20">
          <Breadcrumbs
            items={[{ label: "About", href: "/about" }, { label: settings.founder_name }]}
          />
          <div className="mt-8 grid items-center gap-8 md:grid-cols-12 lg:gap-16">
            <Photo
              src="/images/founder-ajay-gaurh.jpg"
              alt="Portrait of Ajay Gaurh"
              priority
              sizes="(min-width: 768px) 42vw, 100vw"
              className="aspect-[4/5] md:col-span-5"
              imageClassName="object-[50%_15%]"
            />
            <div className="md:col-span-7">
              <p className="eyebrow mb-3 text-teal">Founder Profile</p>
              <h1 className="type-page">{settings.founder_name}</h1>
              <p className="mt-2 text-teal md:text-[1.0625rem]">{settings.founder_profession}</p>
              <blockquote className="type-sub mt-6 max-w-[40ch] font-medium">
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
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <LinkButton href="/book-consultation">
                  Book a Consultation
                </LinkButton>
                <LinkButton href="/about" variant="secondary">
                  About Natural Vastu
                </LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="ivory">
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="type-sub">Spaces and floor-plan advisory</h2>
            <p className="mt-3 max-w-[56ch] text-muted">
              He advises on residential homes, offices, retail spaces, industrial units and land,
              reading each plan through traditional zones and the practical ways people occupy the
              building.
            </p>
            <TextLink href="/services" className="mt-5">
              View consultancy services
            </TextLink>
          </div>
          <div>
            <h2 className="type-sub">Structured Vastu and Astrology courses</h2>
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

      <SplitSection title="Core specializations">
        <ul className="grid gap-x-12 border-t border-line sm:grid-cols-2">
          {founderSpecializations.map((item) => (
            <li key={item} className="border-b border-line py-4 font-medium">
              {item}
            </li>
          ))}
        </ul>
      </SplitSection>

      <Section tone="ivory">
        <h2 className="type-sub">Published writing by {settings.founder_name}</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <li key={article.id} className="border-t border-line pt-5">
              <p className="eyebrow text-teal">{article.category_name}</p>
              <h3 className="type-item mt-2">
                <Link href={`/insights/${article.slug}`} className="hover:text-teal">
                  {article.title}
                </Link>
              </h3>
              <TextLink href={`/insights/${article.slug}`} className="mt-4">
                Read article
              </TextLink>
            </li>
          ))}
        </ul>
      </Section>

      <ConsultationCta />
    </>
  );
}
