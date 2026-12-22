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
import { SERVICE_DEEP_DETAILS } from "@/data/vastu-service-details";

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

  const deepDetail = SERVICE_DEEP_DETAILS[service.slug];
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
        eyebrow={`Service ${service.number_label} · Vastu Consultancy`}
        title={service.title}
        description={service.short_description}
        breadcrumbs={[
          { label: "Vastu Services", href: "/services" },
          { label: service.title },
        ]}
        imageUrl={service.image_url}
        imageAlt={service.title}
      />

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-10 lg:col-span-8">
              <div>
                <p className="nv-eyebrow">What This Service Involves</p>
                <h2 className="nv-h3 mt-2 text-[#202422]">Overview</h2>
                <p className="nv-prose mt-3">{service.overview}</p>
              </div>

              {service.intended_audience && (
                <div className="border-t border-[#DDDCD4] pt-7">
                  <h2 className="nv-h4 text-[#202622]">Who it is intended for</h2>
                  <p className="nv-prose mt-2.5">{service.intended_audience}</p>
                </div>
              )}

              {deepDetail && deepDetail.traditionalConcepts.length > 0 && (
                <div className="border-t border-[#DDDCD4] pt-7">
                  <h2 className="nv-h4 text-[#202622]">
                    Relevant traditional Vastu concepts
                  </h2>
                  <div className="mt-4 divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4]">
                    {deepDetail.traditionalConcepts.map((concept) => (
                      <div key={concept.title} className="py-4">
                        <h3 className="text-[16px] font-semibold text-[#125D60]">
                          {concept.title}
                        </h3>
                        <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#646B65]">
                          {concept.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {deepDetail && deepDetail.methodology.length > 0 && (
                <div className="border-t border-[#DDDCD4] pt-7">
                  <h2 className="nv-h4 text-[#202622]">
                    Consultation methodology
                  </h2>
                  <ol className="mt-4 space-y-3">
                    {deepDetail.methodology.map((step, idx) => (
                      <li
                        key={step}
                        className="flex items-baseline gap-3.5 text-[15px] text-[#202622]"
                      >
                        <span className="text-[12.5px] font-semibold text-[#125D60] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {deepDetail && (
                <div className="grid grid-cols-1 gap-8 border-t border-[#DDDCD4] pt-7 sm:grid-cols-2">
                  <div>
                    <h2 className="nv-h4 text-[#202622]">What clients can expect</h2>
                    <ul className="mt-3 space-y-2.5 text-[14.5px] leading-relaxed text-[#646B65]">
                      {deepDetail.whatToExpect.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#125D60]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h2 className="nv-h4 text-[#202622]">
                      Helpful information to share
                    </h2>
                    <ul className="mt-3 space-y-2.5 text-[14.5px] leading-relaxed text-[#646B65]">
                      {deepDetail.requiredInformation.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#A68A55]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {service.subcategories && service.subcategories.length > 0 && (
                <div className="border-t border-[#DDDCD4] pt-7">
                  <h2 className="nv-h4 text-[#202622]">Included focus areas</h2>
                  <div className="mt-4 divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4]">
                    {service.subcategories.map((sub, idx) => (
                      <div
                        key={sub.id}
                        className="flex items-baseline gap-4 py-3.5 text-[15px] font-medium text-[#202622]"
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
                <div className="border-t border-[#DDDCD4] pt-7">
                  <h2 className="nv-h4 text-[#202622]">Advisory transparency</h2>
                  <p className="nv-prose mt-2.5">{service.approach_notes}</p>
                  <p className="mt-3 text-[14px] text-[#646B65]">
                    Vastu Shastra and Astrology are traditional advisory practices.
                    Guidance is tailored to each property layout and does not replace
                    licensed architectural, structural, legal, or medical advice.
                  </p>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 border border-[#DDDCD4] bg-[#F8F6F0] p-7">
                <p className="nv-eyebrow">Request Consultation</p>
                <h3 className="nv-h4 mt-2 text-[#202622]">
                  Enquire about {service.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#646B65]">
                  {deepDetail?.pricingNote ||
                    "Share your property details and requirements so our consultancy team can review your layout and coordinate next steps."}
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href={`/book-consultation?service=${encodeURIComponent(service.title)}`}
                    className="nv-btn-primary w-full"
                  >
                    Book a Consultation
                  </Link>
                  <Link href="/contact" className="nv-btn-secondary w-full">
                    Contact our team
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-[#DDDCD4] bg-[#F8F6F0] py-16">
        <div className="nv-container">
          <p className="nv-eyebrow">Workflow</p>
          <h2 className="nv-h3 mt-2 mb-8 text-[#202622]">
            How {service.title} proceeds
          </h2>
          <ConsultationProcess />
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="border-t border-[#DDDCD4] bg-white py-16">
          <div className="nv-container max-w-4xl">
            <h2 className="nv-h3 mb-6 text-[#202622]">Related questions</h2>
            <FaqAccordion faqs={faqs.slice(0, 4)} />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-[#DDDCD4] bg-[#F8F6F0] py-16">
          <div className="nv-container">
            <h2 className="nv-h3 text-[#202622]">Related services</h2>
            <div className="mt-6 grid grid-cols-1 divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/services/${r.slug}`}
                  className="group p-6 transition-colors hover:bg-[#F8F6F0]"
                >
                  <h3 className="nv-h4 text-[#202622] group-hover:text-[#125D60]">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] text-[#646B65]">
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
