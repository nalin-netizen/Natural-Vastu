import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  ServiceExplorer,
  type ServiceExplorerItem,
} from "@/components/home/ServiceExplorer";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { InternalHero } from "@/components/shared/InternalHero";
import { listFaqs, listPropertySegments, listServices } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Vastu Services | Visit, Dosh Nivaran, Energy & Colour Vastu",
  description:
    "Explore Natural Vastu consultancy services: Vastu Visit, Vastu Dosh Nivaran, Vastu Products, Energy Vastu, Colour Vastu, Advanced Remedies, and Astrology.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  const services = listServices();
  const segments = listPropertySegments();
  const faqs = listFaqs();

  const explorerItems: ServiceExplorerItem[] = [
    {
      num: "01",
      title: services[0]?.title || "Vastu Visit",
      shortDesc:
        "Personalized assessment of a property through an on-site or floor-plan consultation.",
      imageUrl: services[0]?.image_url || "/images/service-vastu-visit.jpg",
      imageAlt: "Architectural floor plan and brushed brass directional compass",
      href: `/services/${services[0]?.slug || "vastu-visit"}`,
    },
    {
      num: "02",
      title: services[1]?.title || "Vastu Dosh Nivaran",
      shortDesc:
        "Practical non-demolition guidance regarding concerns identified through traditional Vastu assessment.",
      imageUrl: services[1]?.image_url || "/images/service-dosh-nivaran.jpg",
      imageAlt: "Natural timber and limestone joinery meeting an inset brass detail",
      href: `/services/${services[1]?.slug || "vastu-dosh-nivaran"}`,
    },
    {
      num: "03",
      title: "Vastu Products",
      shortDesc:
        "Traditional geometric yantras, pyramids, and directional strips selected on an enquiry basis.",
      imageUrl: "/images/service-products.jpg",
      imageAlt: "Traditional brushed brass Vastu directional instrument",
      href: "/products",
    },
    {
      num: "04",
      title: services[2]?.title || "Energy Vastu",
      shortDesc:
        "Understand traditional approaches to space energy assessment and balancing.",
      imageUrl: services[2]?.image_url || "/images/service-energy-vastu.jpg",
      imageAlt: "Calm courtyard greenery bathed in natural morning sunlight",
      href: `/services/${services[2]?.slug || "energy-vastu"}`,
    },
    {
      num: "05",
      title: services[3]?.title || "Colour Vastu",
      shortDesc:
        "Personalized guidance on colour selection aligned with directions and room activity.",
      imageUrl: services[3]?.image_url || "/images/service-colour-vastu.jpg",
      imageAlt: "Curated architectural colour swatches and material palette samples",
      href: `/services/${services[3]?.slug || "colour-vastu"}`,
    },
    {
      num: "06",
      title: services[4]?.title || "Advanced Remedies",
      shortDesc:
        "Individualized non-structural recommendations based on the consultant's assessment.",
      imageUrl: services[4]?.image_url || "/images/service-advanced-remedies.jpg",
      imageAlt: "Precision brass measurement dividers on neutral stone",
      href: `/services/${services[4]?.slug || "advanced-remedies"}`,
    },
  ];

  return (
    <>
      <InternalHero
        eyebrow="Vastu Consultancy Services"
        title="Practical Vastu guidance for every space."
        description="Understand the exact difference between our six core Vastu services—from initial site visits and non-demolition remedies to colour calibration and Astrology correlation."
        breadcrumbs={[{ label: "Vastu Services" }]}
        imageUrl="/images/service-vastu-visit.jpg"
        imageAlt="Floor plan diagram with brushed brass directional compass"
      />

      {/* Interactive Service Explorer */}
      <section className="border-b border-[#DDDCD4] bg-[#E9E2D5]/45 py-14 lg:py-20">
        <div className="nv-container">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="nv-eyebrow">Interactive Directory</p>
              <h2 className="nv-h2 mt-2 text-[#202622]">
                Compare our six core services
              </h2>
            </div>
            <Link href="/astrology" className="group nv-link">
              <span>Astrology Consultancy</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ServiceExplorer items={explorerItems} />
        </div>
      </section>

      {/* Distinct Editorial Service Breakdown */}
      <section className="bg-white py-10 lg:py-16">
        <div className="nv-container divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4]">
          {services.map((svc, idx) => {
            const reverseDesktop = idx % 2 === 1;
            return (
              <article
                key={svc.id}
                className="grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
              >
                <div
                  className={
                    reverseDesktop ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"
                  }
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DDDCD4] bg-[#E9E2D5]">
                    <Image
                      src={svc.image_url}
                      alt={svc.title}
                      fill
                      loading="eager"
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                </div>

                <div
                  className={
                    reverseDesktop ? "lg:order-1 lg:col-span-7" : "lg:col-span-7"
                  }
                >
                  <span className="text-[13px] font-semibold text-[#125D60] tabular-nums">
                    0{idx + 1} · Vastu Service
                  </span>
                  <h2 className="nv-h2 mt-1 text-[#202622]">{svc.title}</h2>
                  <p className="nv-prose mt-3">{svc.overview}</p>

                  {svc.intended_audience && (
                    <p className="mt-4 border-l-2 border-[#A68A55] pl-3.5 text-[14px] text-[#202622]">
                      <strong className="font-semibold">Intended for:</strong>{" "}
                      {svc.intended_audience}
                    </p>
                  )}

                  {svc.subcategories && svc.subcategories.length > 0 && (
                    <div className="mt-6 border-t border-[#DDDCD4] pt-5">
                      <p className="text-[12px] font-semibold tracking-wider text-[#646B65] uppercase">
                        Included Focus Areas
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                        {svc.subcategories.map((sub) => (
                          <li
                            key={sub.id}
                            className="flex items-center gap-2.5 text-[14.5px] text-[#202622]"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 bg-[#125D60]" />
                            <span>{sub.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-7 flex flex-wrap items-center gap-6">
                    <Link href={`/services/${svc.slug}`} className="nv-btn-primary">
                      <span>Explore {svc.title}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/book-consultation?service=${encodeURIComponent(svc.title)}`}
                      className="nv-link"
                    >
                      Enquire for this service
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Consultation Scope by Property Category */}
      <section className="border-t border-[#DDDCD4] bg-[#F8F6F0] py-16 lg:py-22">
        <div className="nv-container">
          <h2 className="nv-h2 text-[#202622]">Consultancy by property category</h2>
          <div className="mt-8 grid grid-cols-1 divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4] bg-white sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {segments.map((seg, idx) => (
              <Link
                key={seg.id}
                href={`/spaces/${seg.slug}`}
                className="group flex flex-col justify-between p-6 transition-colors hover:bg-[#F8F6F0]"
              >
                <div>
                  <span className="text-[13px] font-semibold text-[#125D60] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="nv-h4 mt-2 text-[#202622] group-hover:text-[#125D60]">
                    {seg.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#646B65]">
                    {seg.summary}
                  </p>
                </div>
                <span className="nv-link mt-5 self-start text-[13.5px]">
                  <span>View scope</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      {faqs.length > 0 && (
        <section className="border-t border-[#DDDCD4] bg-white py-16 lg:py-20">
          <div className="nv-container max-w-4xl">
            <p className="nv-eyebrow">Questions</p>
            <h2 className="nv-h2 mt-2 mb-8 text-[#202622]">
              Service &amp; consultation FAQs
            </h2>
            <FaqAccordion faqs={faqs.slice(0, 6)} />
          </div>
        </section>
      )}

      <ConsultationCtaBanner />
    </>
  );
}
