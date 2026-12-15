import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ConsultationCtaBanner } from "@/components/shared/ConsultationCtaBanner";
import { InternalHero } from "@/components/shared/InternalHero";
import {
  getPropertySegmentBySlug,
  listPropertySegments,
  listServices,
} from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const segment = await getPropertySegmentBySlug(slug, false);
  if (!segment) return { title: "Space Not Found" };
  return {
    title: `${segment.title} | Natural Vastu`,
    description: segment.summary,
    alternates: { canonical: `/spaces/${segment.slug}` },
  };
}

export default async function PropertySegmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [segment, allSegments, services] = await Promise.all([
    getPropertySegmentBySlug(slug, false),
    listPropertySegments(false),
    listServices(false),
  ]);

  if (!segment) {
    notFound();
  }

  const others = allSegments.filter((s) => s.slug !== segment.slug);
  const propertyTypeLabel =
    segment.slug === "residential"
      ? "Residential"
      : segment.slug === "commercial"
        ? "Commercial"
        : segment.slug === "industrial"
          ? "Industrial"
          : "Plot & Property";

  return (
    <>
      <InternalHero
        eyebrow="Spaces we serve"
        title={segment.title}
        description={segment.summary}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: segment.title },
        ]}
        imageUrl={segment.image_url}
        imageAlt={segment.title}
      />

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="nv-h3 text-[#202422]">
                  Key considerations for {segment.title}
                </h2>
                <p className="nv-prose mt-3">{segment.requirements_overview}</p>
              </div>

              <div className="border-t border-[#DDE2DF] pt-7">
                <h2 className="nv-h3 text-[#202422]">Consultation scope</h2>
                <p className="nv-prose mt-3">{segment.consultation_scope}</p>
              </div>

              <div className="border-t border-[#DDE2DF] pt-7">
                <h2 className="nv-h4 text-[#202422]">Applicable services</h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {services.map((svc) => (
                    <Link
                      key={svc.id}
                      href={`/services/${svc.slug}`}
                      className="flex items-center justify-between rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0] px-4 py-3 text-[15px] font-medium text-[#202422] hover:border-[#125D60] hover:text-[#125D60]"
                    >
                      <span>{svc.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-[4px] border border-[#DDE2DF] bg-[#F5F4F0] p-7">
                <h3 className="nv-h4 text-[#202422]">
                  Request a {segment.short_title} consultation
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#606762]">
                  Share your floor plan or site details for a personalized
                  consultation.
                </p>
                <Link
                  href={`/book-consultation?propertyType=${encodeURIComponent(propertyTypeLabel)}`}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-[4px] bg-[#125D60] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#123B3C]"
                >
                  Book a consultation
                </Link>
              </div>
            </aside>
          </div>

          {others.length > 0 && (
            <div className="mt-14 border-t border-[#DDE2DF] pt-10">
              <h2 className="nv-h3 text-[#202422]">Other property segments</h2>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {others.map((o) => (
                  <Link
                    key={o.id}
                    href={`/spaces/${o.slug}`}
                    className="rounded-[4px] border border-[#DDE2DF] p-5 hover:border-[#125D60]"
                  >
                    <h3 className="nv-h4 text-[#202422]">{o.title}</h3>
                    <p className="mt-2 text-[14.5px] text-[#606762]">{o.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="border-b border-white/15">
        <ConsultationCtaBanner />
      </div>
    </>
  );
}
