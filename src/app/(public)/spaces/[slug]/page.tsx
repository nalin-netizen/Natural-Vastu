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
} from "@/data/static-site";

export function generateStaticParams() {
  return listPropertySegments().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const segment = getPropertySegmentBySlug(slug);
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
  const segment = getPropertySegmentBySlug(slug);
  const allSegments = listPropertySegments();
  const services = listServices();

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
        eyebrow={`${propertyTypeLabel} · Spaces We Serve`}
        title={segment.title}
        description={segment.summary}
        breadcrumbs={[
          { label: "Expertise", href: "/services" },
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

              <div className="border-t border-[#D9DEDA] pt-7">
                <h2 className="nv-h3 text-[#202422]">Consultation scope</h2>
                <p className="nv-prose mt-3">{segment.consultation_scope}</p>
              </div>

              <div className="border-t border-[#D9DEDA] pt-7">
                <h2 className="nv-h4 text-[#202422]">Applicable services</h2>
                <div className="mt-4 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA]">
                  {services.map((svc) => (
                    <Link
                      key={svc.id}
                      href={`/services/${svc.slug}`}
                      className="group flex items-center justify-between py-3.5 text-[15px] font-medium text-[#202422] transition-colors hover:text-[#125D60]"
                    >
                      <span>{svc.title}</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#626A65] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#125D60]"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="border-t border-b border-[#D9DEDA] bg-[#F8F7F4] p-7 lg:border">
                <h3 className="nv-h4 text-[#202422]">
                  Request a {segment.short_title} consultation
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#626A65]">
                  Share your floor plan or site details for a personalized
                  consultation.
                </p>
                <Link
                  href={`/book-consultation?propertyType=${encodeURIComponent(propertyTypeLabel)}`}
                  className="nv-btn-primary mt-6 w-full"
                >
                  Book a consultation
                </Link>
              </div>
            </aside>
          </div>

          {others.length > 0 && (
            <div className="mt-14 border-t border-[#D9DEDA] pt-10">
              <h2 className="nv-h3 text-[#202422]">Other property segments</h2>
              <div className="mt-6 grid grid-cols-1 divide-y divide-[#D9DEDA] border-t border-b border-[#D9DEDA] md:grid-cols-3 md:divide-x md:divide-y-0">
                {others.map((o) => (
                  <Link
                    key={o.id}
                    href={`/spaces/${o.slug}`}
                    className="group p-5 transition-colors hover:bg-[#F8F7F4]/70"
                  >
                    <h3 className="nv-h4 text-[#202422] group-hover:text-[#125D60]">
                      {o.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] text-[#626A65]">{o.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ConsultationCtaBanner />
    </>
  );
}
