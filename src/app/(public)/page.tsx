import type { Metadata } from "next";
import Link from "next/link";
import { ServiceIndex } from "@/components/home/ServiceIndex";
import { Testimonials } from "@/components/home/Testimonials";
import { DirectionExplorer } from "@/components/learning/DirectionExplorer";
import { PanchTatvaExplorer } from "@/components/learning/PanchTatvaExplorer";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { ProductList } from "@/components/shared/ProductList";
import { LinkButton, LinkCue, TextLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { founderPersonSchema } from "@/lib/seo/structured-data";
import {
  getWebsiteSettings,
  listArticles,
  listProducts,
  listPropertySegments,
  listServices,
  listTestimonials,
} from "@/data/static-site";

export const metadata: Metadata = buildPageMetadata({
  title: "Vastu Consultant in Kanpur | Natural Vastu",
  description:
    "Explore personalized residential, commercial and industrial Vastu consultancy with Natural Vastu in Kanpur. Connect with Ajay Gaurh for expert guidance.",
  path: "/",
  image: "/images/service-vastu-visit.jpg",
  imageAlt: "Residential floor plan and brass compass at Natural Vastu Kanpur",
});

const segmentAlt: Record<string, string> = {
  residential: "Calm residential living space reviewed for natural daylight and Vastu zoning",
  commercial: "Contemporary office and meeting room reviewed for spatial orientation",
  industrial: "Industrial unit and approach layout studied for operational circulation",
  "plot-property": "Open site and plot topography evaluated prior to building design",
};

const heroFacts = [
  { term: "True north study", detail: "Compass-mapped floor plans" },
  { term: "Panch Tatva", detail: "Balanced elemental zoning" },
  { term: "Astro-Vastu", detail: "Space read with birth charts" },
];

export default function HomePage() {
  const settings = getWebsiteSettings();
  const segments = listPropertySegments();
  const products = listProducts().slice(0, 3);
  const [featured, ...articles] = listArticles({ limit: 3 });
  const testimonials = listTestimonials();

  const credentials = [
    { value: `${settings.experience_years_label} years`, label: "Of Vastu and Astrology study" },
    { value: `Since ${settings.journey_start_year}`, label: "Practising with families and industry" },
    { value: "Non-demolition", label: "Practical remedies prioritised first" },
    { value: "8+ years", label: "Teaching offline and online batches" },
  ];

  return (
    <>
      <JsonLd data={founderPersonSchema()} />
      {/* Hero: text on the grid, photograph running to the right edge of the window from 1024px */}
      <section data-tone="white" className="relative bg-white">
        <Container className="grid lg:grid-cols-2 lg:gap-x-24">
          <div className="py-10 md:py-14 lg:py-20 xl:py-24">
            {/* Tighter on phones so that it stays on one line while the font is still loading */}
            <p className="eyebrow mb-4 text-teal min-[375px]:max-sm:tracking-[0.08em]">
              {settings.hero_eyebrow} · {settings.city}
            </p>
            <h1 className="type-hero max-w-[16ch]">
              Personalized Vastu consultancy for every space.
            </h1>
            <p className="mt-5 max-w-[46ch] text-muted md:text-[1.0625rem]">
              {settings.hero_description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/book-consultation">Book a Consultation</LinkButton>
              <LinkButton href="/services" variant="secondary">
                Explore Our Expertise
              </LinkButton>
            </div>
            <dl className="type-caption mt-10 grid border-t border-line max-sm:divide-y max-sm:divide-line sm:grid-cols-3 sm:gap-6 sm:pt-6">
              {heroFacts.map((fact) => (
                <div key={fact.term} className="max-sm:grid max-sm:grid-cols-[2fr_3fr] max-sm:py-3">
                  <dt className="font-semibold">{fact.term}</dt>
                  <dd className="text-muted sm:mt-1">{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:left-1/2">
          <Photo
            src={settings.hero_image_url}
            alt="Residential floor plan on a desk with a brass directional compass and scale ruler"
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] rounded-none md:aspect-[2/1] lg:aspect-auto lg:h-full"
            imageClassName="object-[72%_50%]"
          />
        </div>
      </section>

      {/* Philosophy and credentials */}
      <Section tone="ivory">
        <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-7">
            <h2 className="type-section max-w-[24ch]">
              Measured directional reading before any remedy is advised.
            </h2>
            <p className="mt-4 max-w-[60ch] text-muted">
              Natural Vastu studies a property through classical directional zoning, natural light,
              and how people live or work inside it. Every recommendation begins with your actual
              layout and favours thoughtful adjustments over structural demolition.
            </p>
            <TextLink href="/about" className="mt-6">
              About Natural Vastu
            </TextLink>
          </div>
          <Photo
            src="/images/about-interior.jpg"
            alt="Living room opening onto a planted courtyard through timber doors"
            sizes="(min-width: 768px) 42vw, 100vw"
            className="aspect-[3/2] md:col-span-5 md:aspect-[4/3]"
          />
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 lg:mt-16 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-line">
          {credentials.map((item) => (
            <div
              key={item.label}
              className="flex flex-col-reverse justify-end lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <dt className="type-small mt-1 text-muted">{item.label}</dt>
              <dd className="type-item whitespace-nowrap text-teal xl:type-sub">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <SectionHeading
          title="Vastu consultancy services"
          description="Six services, each beginning with your floor plan and its true orientation."
          action={<TextLink href="/services">Compare all services</TextLink>}
        />
        <ServiceIndex services={listServices()} />
      </Section>

      {/* Property types */}
      <Section>
        <SectionHeading
          title="Guidance for homes, workplaces and industry"
          description="A family residence, an office floor, a factory and an open plot each carry distinct functional and directional priorities."
        />
        <ul className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {segments.map((segment) => (
            <li key={segment.id}>
              <Link
                href={`/spaces/${segment.slug}`}
                className="group grid grid-cols-[7rem_1fr] items-start gap-4 md:flex md:h-full md:flex-col md:items-stretch md:gap-0"
              >
                <Photo
                  src={segment.image_url}
                  alt={segmentAlt[segment.slug] ?? segment.title}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 112px"
                  className="aspect-square md:aspect-[4/3]"
                />
                <div className="md:mt-5 md:flex md:flex-1 md:flex-col">
                  <h3 className="type-item transition-colors group-hover:text-teal">
                    {segment.title}
                  </h3>
                  <p className="type-small mt-1 text-muted md:mt-2 md:mb-4">{segment.summary}</p>
                  <LinkCue className="mt-auto max-md:hidden">Explore scope</LinkCue>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Directions and elements */}
      <Section tone="ivory">
        <SectionHeading
          title="Understanding directions and the five elements"
          description="Select a direction or element to read its traditional association. This is an educational overview, not a substitute for a property assessment."
          action={<TextLink href="/courses">Study Vastu with us</TextLink>}
        />
        <DirectionExplorer />
        <div className="mt-12 lg:mt-16">
          <h3 className="type-sub mb-6">Panch Tatva, the five elements</h3>
          <PanchTatvaExplorer />
        </div>
      </Section>

      {/* Founder */}
      <Section>
        <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-16">
          {settings.founder_photo_approved && settings.founder_photo_url && (
            <Photo
              src={settings.founder_photo_url}
              alt={`${settings.founder_name}, founder of ${settings.company_name}`}
              sizes="(min-width: 768px) 42vw, 100vw"
              className="aspect-[4/5] md:col-span-5"
              imageClassName="object-[50%_15%]"
            />
          )}
          <div className="md:col-span-7">
            <h2 className="type-section">Experience rooted in analytical study.</h2>
            <p className="type-item mt-5">{settings.founder_name}</p>
            <p className="type-small text-teal">
              {settings.founder_profession} · {settings.founder_qualification}
            </p>
            <p className="mt-5 max-w-[60ch] text-muted">
              {settings.founder_name} began studying Astrology and Vastu Shastra in{" "}
              {settings.journey_start_year}. Combining a computer engineering background with Vedic,
              Energy, Aroma and Industrial Vastu alongside Parashari, Bhrigu Nandi Nadi and
              Nakshatra Nadi astrology, he brings structured analysis to every site.
            </p>
            <p className="mt-4 max-w-[60ch] text-muted">
              Alongside his Kanpur practice, he has taught Vastu and Astrology for over eight years
              across offline and online batches.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <TextLink href="/about/ajay-gaurh">Read full founder profile</TextLink>
              <TextLink href="/astrology">Explore Astrology consultancy</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="stone">
        <SectionHeading
          title="How a consultation works"
          description="From sharing your layout details to putting practical, prioritised guidance into place."
        />
        <ProcessSteps />
      </Section>

      {settings.show_products_on_home && products.length > 0 && (
        <Section>
          <SectionHeading
            title="Vastu products, supplied on enquiry"
            description="Traditional yantras, pyramids and directional strips, recommended only when relevant to your property."
            action={<TextLink href="/products">Explore all products</TextLink>}
          />
          <ProductList products={products} />
        </Section>
      )}

      {/* Articles and courses */}
      {featured && (
        <Section tone="ivory">
          <SectionHeading
            title="Learning and insights"
            action={<TextLink href="/insights">Browse all articles</TextLink>}
          />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Link href={`/insights/${featured.slug}`} className="group block lg:col-span-7">
              <Photo
                src={featured.cover_image_url}
                alt=""
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="aspect-[16/10]"
              />
              <p className="type-caption mt-5 text-muted">
                {featured.category_name} · {featured.reading_time_minutes} min read
              </p>
              <h3 className="type-sub mt-1 transition-colors group-hover:text-teal">
                {featured.title}
              </h3>
              <p className="mt-2 max-w-[60ch] text-muted">{featured.excerpt}</p>
            </Link>

            <div className="flex flex-col lg:col-span-5">
              <ul className="border-t border-line">
                {articles.map((article) => (
                  <li key={article.id} className="border-b border-line">
                    <Link href={`/insights/${article.slug}`} className="group block py-6">
                      <p className="type-caption text-muted">
                        {article.category_name} · {article.reading_time_minutes} min read
                      </p>
                      <h3 className="type-item mt-1 transition-colors group-hover:text-teal">
                        {article.title}
                      </h3>
                      <p className="type-small mt-2 text-muted">{article.excerpt}</p>
                    </Link>
                  </li>
                ))}
              </ul>
              {settings.show_courses_on_home && (
                <div
                  data-tone="teal"
                  className="on-teal mt-8 flex flex-1 flex-col justify-center rounded-base bg-teal-deep p-6 text-white lg:p-8"
                >
                  <h3 className="type-sub">Vastu Professional Courses</h3>
                  <p className="type-small mt-2 max-w-[46ch] text-on-teal">
                    Beginner, Advance and Professional levels of 4, 8 and 12 modules, taught by{" "}
                    {settings.founder_name}.
                  </p>
                  <TextLink href="/courses" onDark className="mt-5 self-start">
                    Compare courses and fees
                  </TextLink>
                </div>
              )}
            </div>
          </div>
        </Section>
      )}

      {settings.show_testimonials && testimonials.length > 0 && (
        <Testimonials testimonials={testimonials} />
      )}

      <ConsultationCta />
    </>
  );
}
