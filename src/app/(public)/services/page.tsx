import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import { listPropertySegments, listServices } from "@/data/static-site";

export const metadata: Metadata = {
  title: "Vastu Services | Visit, Dosh Nivaran, Energy & Colour Vastu",
  description:
    "Explore Natural Vastu consultancy services: Vastu Visit, Vastu Dosh Nivaran, Vastu Products, Energy Vastu, Colour Vastu, and Advanced Remedies.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  const services = listServices();
  const segments = listPropertySegments();

  return (
    <>
      <InternalHero
        eyebrow="Consultancy services"
        title="Practical Vastu guidance for every space."
        description="Structured Vastu assessment, non-demolition remedies, directional colour guidance, and customized consultancy for residential, commercial, and industrial properties."
        breadcrumbs={[{ label: "Services" }]}
        imageUrl="/images/service-vastu-visit.jpg"
        imageAlt="Architectural courtyard floor plan and directional brass compass"
      />

      <section className="bg-white py-10 lg:py-16">
        <div className="nv-container divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA]">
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
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDEEE9]">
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
                  <span className="font-editorial text-[24px] text-[#125D60] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h2 className="nv-h2 mt-1 text-[#1D211F]">{svc.title}</h2>
                  <p className="nv-prose mt-4">{svc.overview}</p>

                  {svc.subcategories && svc.subcategories.length > 0 && (
                    <div className="mt-6 border-t border-[#D9DEDA] pt-5">
                      <p className="text-[12px] font-medium tracking-wider text-[#626A65] uppercase">
                        Included focus areas
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                        {svc.subcategories.map((sub) => (
                          <li
                            key={sub.id}
                            className="flex items-center gap-2.5 text-[14.5px] text-[#1D211F]"
                          >
                            <span className="h-1 w-1 shrink-0 bg-[#125D60]" />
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

      <section className="border-t border-[#D9DEDA] bg-[#F7F6F2] py-16 lg:py-22">
        <div className="nv-container">
          <h2 className="nv-h2 text-[#1D211F]">Consultancy by property type</h2>
          <div className="mt-8 grid grid-cols-1 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] bg-white sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {segments.map((seg, idx) => (
              <Link
                key={seg.id}
                href={`/spaces/${seg.slug}`}
                className="group flex flex-col justify-between p-6 transition-colors hover:bg-[#F7F6F2]/70"
              >
                <div>
                  <span className="font-editorial text-[18px] text-[#125D60]">
                    0{idx + 1}
                  </span>
                  <h3 className="nv-h4 mt-2 text-[#1D211F] group-hover:text-[#125D60]">
                    {seg.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#626A65]">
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

      <ConsultationCtaBanner />
    </>
  );
}
