import type { Metadata } from "next";
import Link from "next/link";
import { ServiceIndex } from "@/components/home/ServiceIndex";
import { Testimonials } from "@/components/home/Testimonials";
import { DirectionExplorer } from "@/components/learning/DirectionExplorer";
import { PanchTatvaExplorer } from "@/components/learning/PanchTatvaExplorer";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { ProductList } from "@/components/shared/ProductList";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { Photo } from "@/components/ui/Photo";
import {
  getWebsiteSettings,
  listArticles,
  listProducts,
  listPropertySegments,
  listServices,
  listTestimonials,
} from "@/data/static-site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const segmentAlt: Record<string, string> = {
  residential: "Calm residential living space reviewed for natural daylight and Vastu zoning",
  commercial: "Contemporary office and meeting room reviewed for spatial orientation",
  industrial: "Industrial unit and approach layout studied for operational circulation",
  "plot-property": "Open site and plot topography evaluated prior to building design",
};

export default function HomePage() {
  const settings = getWebsiteSettings();
  const segments = listPropertySegments();
  const products = listProducts().slice(0, 3);
  const [featured, ...articles] = listArticles({ limit: 3 });
  const testimonials = listTestimonials();

  const credentials = [
    { value: `${settings.experience_years_label} Years`, label: "Of Vastu and Astrology study" },
    { value: `Since ${settings.journey_start_year}`, label: "Practising with families and industry" },
    { value: "Non-Demolition", label: "Practical remedies prioritised first" },
    { value: "8+ Years", label: "Teaching offline and online batches" },
  ];

  return (
    <>
      {/* 01. Premium Editorial Hero */}
      <section className="bg-vastu-grid border-b border-line bg-white">
        <Container className="py-10 md:py-14 lg:py-18">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="eyebrow mb-4 text-teal">
                {settings.hero_eyebrow} · {settings.city}
              </p>
              <h1 className="type-hero max-w-[16ch]">
                A deeper understanding of the spaces around us.
              </h1>
              <p className="mt-5 max-w-[46ch] text-base text-muted md:text-lg">
                {settings.hero_description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <LinkButton href="/book-consultation">Book a Consultation</LinkButton>
                <LinkButton href="/services" variant="secondary">
                  Explore Our Expertise
                </LinkButton>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
                <div>
                  <p className="type-caption font-semibold text-ink">True North Study</p>
                  <p className="type-caption mt-0.5 text-muted">Compass-mapped floor plans</p>
                </div>
                <div>
                  <p className="type-caption font-semibold text-ink">Panch Tatva</p>
                  <p className="type-caption mt-0.5 text-muted">Balanced elemental zoning</p>
                </div>
                <div>
                  <p className="type-caption font-semibold text-ink">Astro-Vastu</p>
                  <p className="type-caption mt-0.5 text-muted">Space read with birth charts</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-line bg-ivory p-3 sm:p-4">
                <Photo
                  src={settings.hero_image_url}
                  alt="Residential floor plan on a desk with a brass directional compass and scale ruler"
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="aspect-[4/3] lg:aspect-[5/4]"
                  imageClassName="object-[78%_50%]"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted">
                  <span className="font-medium text-ink">
                    Floor plan orientation and directional grid study
                  </span>
                  <span className="tabular-nums">0° N · 90° E · 180° S · 270° W</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 02 & 03. Brand Philosophy + Verified Credentials */}
      <Section tone="ivory" className="border-b border-line">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3 text-teal">Philosophy and Method</p>
            <h2 className="type-section max-w-[20ch]">
              Measured directional reading before any remedy is advised.
            </h2>
            <p className="mt-5 max-w-[58ch] text-base text-muted lg:text-lg">
              Natural Vastu studies a property through classical directional zoning, natural light,
              and how people live or work inside it. Every recommendation begins with your actual
              layout and favours thoughtful adjustments over structural demolition.
            </p>
            <TextLink href="/about" className="mt-6">
              About Natural Vastu and Ajay Gaurh
            </TextLink>
          </div>
          <div className="lg:col-span-5">
            <Photo
              src="/images/about-interior.jpg"
              alt="Balanced interior living space with natural light and quiet proportions"
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[4/3] border border-line"
            />
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 border-t border-l border-line bg-white lg:mt-16 lg:grid-cols-4">
          {credentials.map((item) => (
            <div
              key={item.label}
              className="flex flex-col-reverse justify-end border-r border-b border-line p-5 sm:p-6"
            >
              <dt className="type-small mt-1.5 text-muted">{item.label}</dt>
              <dd className="type-item font-semibold text-teal">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* 04. Interactive Six-Service Directory */}
      <Section tone="white" className="border-b border-line">
        <SectionHeading
          eyebrow="Areas of Practice"
          title="Vastu consultancy services"
          description="Select a service to see its focus, intended properties and consultation approach."
          action={<TextLink href="/services">Compare all six services</TextLink>}
        />
        <ServiceIndex services={listServices()} />
      </Section>

      {/* 05. Residential, Commercial, Industrial & Plot Consultation */}
      <Section tone="stone" className="border-b border-line">
        <SectionHeading
          eyebrow="Property Scope"
          title="Guidance tailored to homes, workplaces and industry"
          description="A family residence, an office floor, a factory plant and an open plot each carry distinct functional and directional priorities."
          action={<TextLink href="/case-studies">Consultation scope by property</TextLink>}
        />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {segments.map((segment, idx) => (
            <li
              key={segment.id}
              className="group flex flex-col border border-line bg-white transition-colors hover:border-teal"
            >
              <Link href={`/spaces/${segment.slug}`} className="flex flex-1 flex-col p-5">
                <Photo
                  src={segment.image_url}
                  alt={segmentAlt[segment.slug] ?? segment.title}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                  className="aspect-[4/3]"
                  imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="eyebrow mt-5 text-muted tabular-nums">0{idx + 1}</span>
                <h3 className="type-item mt-1 transition-colors group-hover:text-teal">
                  {segment.title}
                </h3>
                <p className="type-small mt-2 flex-1 text-muted">{segment.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
                  Explore scope
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 06. Understanding the Principles of Vastu (Compass + Panch Tatva) */}
      <Section tone="ivory" className="border-b border-line">
        <SectionHeading
          eyebrow="Interactive Vastu Primer"
          title="Understanding directions and the five elements"
          description="Select a direction or element to read its traditional Vastu association. Shared as an educational overview rather than a substitute for a property assessment."
          action={<TextLink href="/courses#basics">Study Vastu concepts</TextLink>}
        />
        <DirectionExplorer />
        <div className="mt-12 lg:mt-16">
          <h3 className="type-sub mb-5">Panch Tatva, the five elements</h3>
          <PanchTatvaExplorer />
        </div>
      </Section>

      {/* 07. Founder Introduction */}
      <Section tone="white" className="border-b border-line">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {settings.founder_photo_approved && settings.founder_photo_url && (
            <div className="lg:col-span-5">
              <div className="border border-line bg-ivory p-3">
                <Photo
                  src={settings.founder_photo_url}
                  alt={`${settings.founder_name}, founder of ${settings.company_name}`}
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="aspect-[4/5]"
                  imageClassName="object-[50%_15%]"
                />
              </div>
            </div>
          )}
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3 text-teal">Founder and Lead Consultant</p>
            <h2 className="type-section">Experience rooted in analytical study.</h2>
            <p className="mt-4 text-lg font-semibold text-ink">
              {settings.founder_name} · {settings.founder_qualification}
            </p>
            <p className="type-small font-medium text-teal">{settings.founder_profession}</p>
            <p className="mt-5 max-w-[58ch] text-muted">
              {settings.founder_name} began studying Astrology and Vastu Shastra in{" "}
              {settings.journey_start_year}. Combining a computer engineering background with Vedic,
              Energy, Aroma and Industrial Vastu alongside Parashari, Bhrigu Nandi Nadi and
              Nakshatra Nadi astrology, he brings structured analysis to every site.
            </p>
            <p className="mt-4 max-w-[58ch] text-muted">
              Alongside his Kanpur practice, he has taught Vastu and Astrology for over eight years
              across offline and online batches.
            </p>
            <div className="mt-7 flex flex-wrap gap-6">
              <TextLink href="/about/ajay-gaurh">Read full founder profile</TextLink>
              <TextLink href="/astrology">Explore Astrology consultancy</TextLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 08. Consultation Methodology */}
      <Section tone="stone" className="border-b border-line">
        <SectionHeading
          eyebrow="Consultation Process"
          title="How a Natural Vastu consultation works"
          description="From sharing your layout details to implementing practical, priority-ordered guidance."
          action={<LinkButton href="/book-consultation" variant="secondary">Start an Enquiry</LinkButton>}
        />
        <ProcessSteps />
      </Section>

      {/* 09. Featured Vastu Products */}
      {settings.show_products_on_home && products.length > 0 && (
        <Section tone="white" className="border-b border-line">
          <SectionHeading
            eyebrow="Curated Essentials"
            title="Vastu products supplied on enquiry"
            description="Traditional yantras, pyramids and directional strips recommended only when relevant to your property assessment."
            action={<TextLink href="/products">Explore all products</TextLink>}
          />
          <ProductList products={products} />
        </Section>
      )}

      {/* 10. Learning & Educational Insights */}
      {featured && (
        <Section tone="ivory" className="border-b border-line">
          <SectionHeading
            eyebrow="Knowledge and Writing"
            title="Learning and insights"
            action={<TextLink href="/insights">Browse all articles</TextLink>}
          />
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Link
              href={`/insights/${featured.slug}`}
              className="group flex flex-col border border-line bg-white p-5 transition-colors hover:border-teal lg:col-span-7"
            >
              <Photo
                src={featured.cover_image_url}
                alt={featured.title}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="aspect-[16/9]"
                imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <p className="eyebrow mt-5 text-teal">
                {featured.category_name} · {featured.reading_time_minutes} min read
              </p>
              <h3 className="type-sub mt-2 transition-colors group-hover:text-teal">
                {featured.title}
              </h3>
              <p className="type-small mt-3 max-w-[60ch] text-muted">{featured.excerpt}</p>
            </Link>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              {settings.show_courses_on_home && (
                <div className="border border-teal/25 bg-teal-deep p-6 text-white">
                  <p className="eyebrow text-on-teal">Structured Education</p>
                  <h3 className="type-item mt-2">Vastu Professional Courses</h3>
                  <p className="type-small mt-2 text-on-teal">
                    Beginner (4 modules), Advance (8 modules) and Professional (12 modules) taught
                    directly by {settings.founder_name}.
                  </p>
                  <TextLink href="/courses" onDark className="mt-5">
                    Compare courses and fees
                  </TextLink>
                </div>
              )}

              <ul className="border-t border-line">
                {articles.map((article) => (
                  <li key={article.id} className="border-b border-line py-5">
                    <p className="type-caption text-teal">
                      {article.category_name} · {article.reading_time_minutes} min read
                    </p>
                    <h3 className="type-item mt-1">{article.title}</h3>
                    <p className="type-small mt-1.5 text-muted">{article.excerpt}</p>
                    <TextLink href={`/insights/${article.slug}`} className="mt-3">
                      Read article
                    </TextLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      )}

      {/* 11. Verified Client Experiences (hidden automatically when unapproved/empty) */}
      {settings.show_testimonials && testimonials.length > 0 && (
        <Testimonials testimonials={testimonials} />
      )}

      {/* 12. Final Consultation CTA */}
      <ConsultationCta />
    </>
  );
}
