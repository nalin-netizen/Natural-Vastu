import type { Metadata } from "next";
import Link from "next/link";
import { ServiceIndex } from "@/components/home/ServiceIndex";
import { Testimonials } from "@/components/home/Testimonials";
import { CompassDial } from "@/components/illustrations/CompassDial";
import { DirectionalPlan } from "@/components/illustrations/DirectionalPlan";
import { VastuMandala } from "@/components/illustrations/VastuMandala";
import { CompassExplorer } from "@/components/learning/CompassExplorer";
import { PanchTatva } from "@/components/learning/PanchTatva";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCta } from "@/components/shared/ConsultationCta";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { ProductList } from "@/components/shared/ProductList";
import { LinkButton, LinkCue, TextLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { LoadingImage } from "@/components/ui/LoadingImage";
import { Photo } from "@/components/ui/Photo";
import { DIRECTIONAL_PLANS } from "@/data/directional-plans";
import {
  getWebsiteSettings,
  listArticles,
  listProducts,
  listPropertySegments,
  listServices,
  listTestimonials,
} from "@/data/static-site";
import type { ZoneId } from "@/lib/direction-zones";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { founderPersonSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Vastu Consultant in Kanpur | Natural Vastu",
  description:
    "Explore personalized residential, commercial and industrial Vastu consultancy with Natural Vastu in Kanpur. Connect with Ajay Gaurh for expert guidance.",
  path: "/",
  image: "/images/vastu-directional-compass.jpg",
  imageAlt: "Open brass compass on weathered wood",
});

/** The zones named on each small plan: those that most shape that kind of consultation. */
const segmentZones: Record<string, ZoneId[]> = {
  residential: ["ne", "se", "sw"],
  commercial: ["ne", "e", "sw"],
  industrial: ["nw", "s", "se"],
  "plot-property": ["ne", "sw"],
};

export default function HomePage() {
  const settings = getWebsiteSettings();
  const products = listProducts().slice(0, 3);
  const articles = listArticles({ limit: 3 });
  const testimonials = listTestimonials();

  const credentials = [
    { term: `Since ${settings.journey_start_year}`, detail: "In Vastu and Astrology" },
    { term: settings.founder_name, detail: settings.founder_profession },
    { term: "8+ years", detail: "Teaching, offline and online" },
    { term: settings.city, detail: "On-site and floor-plan consultations" },
  ];

  return (
    <>
      <JsonLd data={founderPersonSchema()} />

      <section data-tone="ivory" className="overflow-hidden bg-ivory">
        <Container className="grid items-center gap-x-10 gap-y-10 py-10 md:py-14 lg:grid-cols-12 lg:py-12 xl:py-14">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5 text-teal max-sm:tracking-[0.08em]">{settings.hero_eyebrow}</p>
            <h1 className="type-hero max-w-[11ch]">Every direction has a meaning.</h1>
            <p className="mt-5 max-w-[44ch] text-muted md:text-[1.0625rem]">
              Personalized Vastu guidance for homes, workplaces and industrial spaces, rooted in
              traditional knowledge.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/book-consultation">Book a Consultation</LinkButton>
              <LinkButton href="/services" variant="secondary">
                Explore Vastu Services
              </LinkButton>
            </div>
          </div>
          {/* Signature figure: a real compass at the centre of the eight directions and the 9×9 grid. */}
          <div className="relative mx-auto aspect-square w-full max-w-[620px] lg:col-span-6">
            <CompassDial className="absolute inset-0 size-full" />
            <div className="absolute inset-[19.5%] overflow-hidden rounded-full bg-skeleton">
              <LoadingImage
                src="/images/brass-compass-closeup.jpg"
                alt="Brass compass with its needle settling on north"
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 410px, 66vw"
                className="settle object-cover object-[50%_60%]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section data-tone="white" aria-label="About the practice" className="border-t border-line bg-white">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {credentials.map((item) => (
              <div key={item.term} className="py-5 pr-4 lg:px-8 lg:py-7 lg:first:pl-0">
                <dt className="font-semibold">{item.term}</dt>
                <dd className="type-small text-muted">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-6 lg:col-span-5">
            <h2 className="type-section max-w-[16ch]">Understanding the balance of your space.</h2>
            <p className="mt-5 max-w-[50ch] text-muted">
              Vastu Shastra is a traditional Indian way of reading a building through its directions,
              its five elements and the open space at its centre.
            </p>
            <p className="mt-4 max-w-[50ch] text-muted">
              A consultation places your actual floor plan over that tradition, considers how you use
              each room, and suggests what could be improved.
            </p>
            <TextLink href="/about" className="mt-6">
              About Natural Vastu
            </TextLink>
          </div>
          <figure className="md:col-span-6 lg:col-span-6 lg:col-start-7">
            <VastuMandala className="mx-auto w-full max-w-[540px]" />
            <figcaption className="type-caption mx-auto max-w-[460px] text-muted">
              The Vastu Purusha Mandala, simplified: 81 parts, an open centre and a guardian for each
              direction.
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section>
        <SectionHeading
          title="Panch Tatva, the five elements"
          description="Each element is traditionally associated with a direction and a quality of space."
        />
        <PanchTatva />
      </Section>

      <Section tone="ivory">
        <SectionHeading
          title="Eight directions, read one at a time"
          description="Turn the compass to see what each direction is traditionally associated with."
        />
        <CompassExplorer action={{ href: "/courses#basics", label: "Learn the directions" }} />
      </Section>

      <Section>
        <SectionHeading
          title="Vastu services"
          action={<TextLink href="/services">View all services</TextLink>}
        />
        <ServiceIndex services={listServices()} />
      </Section>

      <Section>
        <SectionHeading
          title="A different reading for every kind of place"
          description="A home, an office, a factory and an open plot are not studied in the same way."
        />
        <ul className="grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {listPropertySegments().map((segment) => {
            const plan = DIRECTIONAL_PLANS[segment.slug];
            return (
              <li key={segment.id}>
                <Link href={`/spaces/${segment.slug}`} className="group grid h-full grid-cols-[8rem_1fr] items-start gap-x-4 sm:flex sm:flex-col sm:items-stretch">
                  {plan && (
                    <DirectionalPlan
                      plan={plan}
                      highlight={segmentZones[segment.slug]}
                      open={segment.slug === "plot-property"}
                      compact
                      className="w-full max-sm:row-span-3 max-sm:-ml-2 max-sm:[&_text]:hidden"
                    />
                  )}
                  <h3 className="type-item mt-3 transition-colors group-hover:text-teal">{segment.title}</h3>
                  <p className="type-small mt-1 text-muted sm:mb-4">{segment.summary}</p>
                  <LinkCue className="max-sm:mt-2 sm:mt-auto">See what is studied</LinkCue>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="type-caption mt-8 text-muted">Teaching diagrams, not client properties.</p>
      </Section>

      <section data-tone="sand" className="bg-sand">
        <Container className="grid items-center gap-8 py-14 md:grid-cols-12 md:py-16 lg:gap-16 lg:py-24">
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
            <h2 className="type-section">Knowledge guided by experience.</h2>
            <p className="type-item mt-6">{settings.founder_name}</p>
            <p className="text-teal">
              {settings.founder_profession}, {settings.founder_qualification}
            </p>
            <p className="mt-5 max-w-[56ch] text-muted">
              {settings.founder_name} began studying Astrology and Vastu in{" "}
              {settings.journey_start_year}. His work brings together Vedic, Energy, Aroma and
              Industrial Vastu with Parashari, Bhrigu Nandi Nadi and Nakshatra Nadi astrology.
            </p>
            <p className="mt-4 max-w-[56ch] text-muted">
              He also teaches both subjects, in Kanpur and online.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              <TextLink href="/about/ajay-gaurh">Meet {settings.founder_name}</TextLink>
              <TextLink href="/astrology">Astrology consultancy</TextLink>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading title="How a consultation works" />
        <ProcessSteps />
      </Section>

      {settings.show_products_on_home && products.length > 0 && (
        <Section tone="ivory">
          <SectionHeading
            title="Vastu products, supplied on enquiry"
            description="Suggested only when they suit your plan."
            action={<TextLink href="/products">View products</TextLink>}
          />
          <ProductList products={products} />
        </Section>
      )}

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {settings.show_courses_on_home && (
            <Link href="/courses" className="group block lg:col-span-7">
              <Photo
                src="/images/jantar-mantar-marble.jpg"
                alt="Marble scales of an astronomical instrument at Jantar Mantar, Jaipur"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="aspect-[3/2]"
              />
              <h2 className="type-section mt-6 transition-colors group-hover:text-teal">
                Study Vastu and Astrology
              </h2>
              <p className="mt-3 mb-4 max-w-[56ch] text-muted">
                Beginner, Advance and Professional courses of 4, 8 and 12 modules, taught by{" "}
                {settings.founder_name}.
              </p>
              <LinkCue>Compare the courses</LinkCue>
            </Link>
          )}
          <div className="lg:col-span-5">
            <h2 className="type-sub">From Insights</h2>
            <ul className="mt-5 border-t border-line">
              {articles.map((article) => (
                <li key={article.id} className="border-b border-line">
                  <Link href={`/insights/${article.slug}`} className="group block py-6">
                    <h3 className="type-item transition-colors group-hover:text-teal">{article.title}</h3>
                    <p className="type-small mt-2 text-muted">{article.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink href="/insights" className="mt-6">
              Read all articles
            </TextLink>
          </div>
        </div>
      </Section>

      {settings.show_testimonials && testimonials.length > 0 && (
        <Testimonials testimonials={testimonials} />
      )}

      <ConsultationCta />
    </>
  );
}
