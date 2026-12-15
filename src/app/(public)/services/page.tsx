import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import { listPropertySegments, listServices } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Vastu Services | Visit, Dosh Nivaran, Energy & Colour Vastu",
  description:
    "Explore Natural Vastu consultancy services: Vastu Visit, Vastu Dosh Nivaran, Vastu Products, Energy Vastu, Colour Vastu, and Advanced Remedies.",
  alternates: { canonical: "/services" },
};

export default async function ServicesIndexPage() {
  const [services, segments] = await Promise.all([
    listServices(false),
    listPropertySegments(false),
  ]);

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

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container space-y-10">
          {services.map((svc) => (
            <article
              key={svc.id}
              className="grid grid-cols-1 gap-8 rounded-[4px] border border-[#DDE2DF] bg-white p-6 lg:grid-cols-12 lg:p-8"
            >
              <div className="lg:col-span-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#F5F4F0]">
                  <Image
                    src={svc.image_url}
                    alt={svc.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-8">
                <div>
                  <h2 className="nv-h3 text-[#202422]">{svc.title}</h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#606762]">
                    {svc.overview}
                  </p>

                  {svc.subcategories && svc.subcategories.length > 0 && (
                    <div className="mt-6">
                      <p className="text-[13px] font-semibold text-[#202422]">
                        Included focus areas
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {svc.subcategories.map((sub) => (
                          <li
                            key={sub.id}
                            className="flex items-center gap-2 text-[14.5px] text-[#606762]"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#125D60]" />
                            <span>{sub.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-[#DDE2DF] pt-5">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center justify-center rounded-[4px] bg-[#125D60] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#123B3C]"
                  >
                    Explore {svc.title}
                  </Link>
                  <Link
                    href={`/book-consultation?service=${encodeURIComponent(svc.title)}`}
                    className="inline-flex items-center justify-center rounded-[4px] border border-[#202422] px-5 py-2.5 text-[14px] font-medium text-[#202422] hover:bg-[#202422] hover:text-white"
                  >
                    Enquire now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#DDE2DF] bg-[#F5F4F0] py-16 lg:py-22">
        <div className="nv-container">
          <h2 className="nv-h2 text-[#202422]">Consultancy by property type</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {segments.map((seg) => (
              <Link
                key={seg.id}
                href={`/spaces/${seg.slug}`}
                className="group rounded-[4px] border border-[#DDE2DF] bg-white p-6 transition-colors hover:border-[#125D60]"
              >
                <h3 className="nv-h4 text-[#202422] group-hover:text-[#125D60]">
                  {seg.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#606762]">
                  {seg.summary}
                </p>
                <span className="nv-link mt-4 text-[13.5px]">
                  <span>View scope</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="border-b border-white/15">
        <ConsultationCtaBanner />
      </div>
    </>
  );
}
