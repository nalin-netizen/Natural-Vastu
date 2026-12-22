import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsultationProcess } from "@/components/home/ConsultationProcess";
import { JsonLd } from "@/components/seo/JsonLd";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { InternalHero } from "@/components/shared/InternalHero";
import {
  getServiceBySlug,
  getWebsiteSettings,
  listFaqs,
  listServices,
} from "@/data/static-site";

export function generateStaticParams() {
  return listServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} | Natural Vastu Services`,
    description: service.short_description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const allServices = listServices();
  const faqs = listFaqs();
  const settings = getWebsiteSettings();

  if (!service) {
    notFound();
  }

  const related = allServices.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.overview,
    provider: {
      "@type": "ProfessionalService",
      name: settings.company_name,
      address: {
        "@type": "PostalAddress",
        addressLocality: settings.city,
        addressRegion: settings.state,
        addressCountry: "IN",
      },
    },
    areaServed: "India",
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <InternalHero
        eyebrow="Vastu expertise"
        title={service.title}
        description={service.short_description}
        breadcrumbs={[
          { label: "Expertise", href: "/services" },
          { label: service.title },
        ]}
        imageUrl={service.image_url}
        imageAlt={service.title}
      />

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="nv-h3 text-[#202422]">Service overview</h2>
                <p className="nv-prose mt-3">{service.overview}</p>
              </div>

              {service.intended_audience && (
                <div className="border-t border-[#D9DEDA] pt-7">
                  <h2 className="nv-h4 text-[#202422]">Suitable property types</h2>
                  <p className="nv-prose mt-2.5">{service.intended_audience}</p>
                </div>
              )}

              {service.consultation_scope && (
                <div className="border-t border-[#D9DEDA] pt-7">
                  <h2 className="nv-h4 text-[#202422]">Scope of consultation</h2>
                  <p className="nv-prose mt-2.5">{service.consultation_scope}</p>
                </div>
              )}

              {service.subcategories && service.subcategories.length > 0 && (
                <div className="border-t border-[#D9DEDA] pt-7">
                  <h2 className="nv-h4 text-[#202422]">Included sub-services</h2>
                  <div className="mt-4 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA]">
                    {service.subcategories.map((sub, idx) => (
                      <div
                        key={sub.id}
                        className="flex items-baseline gap-4 py-3.5 text-[15px] font-medium text-[#202422]"
                      >
                        <span className="text-[12.5px] font-semibold text-[#125D60] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{sub.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.approach_notes && (
                <div className="border-t border-[#D9DEDA] pt-7">
                  <h2 className="nv-h4 text-[#202422]">Consultation guidance</h2>
                  <p className="nv-prose mt-2.5">{service.approach_notes}</p>
                  <p className="mt-3 text-[14px] text-[#626A65]">
                    Vastu Shastra and Astrology are traditional advisory practices.
                    Guidance is tailored to each property layout and does not replace
                    licensed architectural, structural, legal, or medical advice.
                  </p>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 border border-[#D9DEDA] bg-[#F8F7F4] p-7">
                <p className="nv-eyebrow">Direct Enquiry</p>
                <h3 className="nv-h4 mt-2 text-[#202422]">
                  Enquire about {service.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#626A65]">
                  Share your property details and requirements so our consultancy team
                  can review your layout and coordinate next steps.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href={`/book-consultation?service=${encodeURIComponent(service.title)}`}
                    className="nv-btn-primary w-full"
                  >
                    Book a Consultation
                  </Link>
                  <Link
                    href="/contact"
                    className="nv-btn-secondary w-full"
                  >
                    Contact our team
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Relevant Process */}
      <section className="border-t border-[#D9DEDA] bg-[#F8F7F4] py-16">
        <div className="nv-container">
          <p className="nv-eyebrow">Process</p>
          <h2 className="nv-h3 mt-2 mb-8 text-[#202422]">
            How {service.title} proceeds
          </h2>
          <ConsultationProcess />
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="border-t border-[#D9DEDA] bg-white py-16">
          <div className="nv-container">
            <h2 className="nv-h3 mb-6 text-[#202422]">Related questions</h2>
            <FaqAccordion faqs={faqs.slice(0, 4)} />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-[#D9DEDA] bg-[#F8F7F4] py-16">
          <div className="nv-container">
            <h2 className="nv-h3 text-[#202422]">Related services</h2>
            <div className="mt-6 grid grid-cols-1 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/services/${r.slug}`}
                  className="group p-6 transition-colors hover:bg-[#F8F7F4]"
                >
                  <h3 className="nv-h4 text-[#202422] group-hover:text-[#125D60]">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] text-[#626A65]">
                    {r.short_description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ConsultationCtaBanner />
    </>
  );
}
