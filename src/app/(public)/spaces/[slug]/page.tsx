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
  if (!segment) return { title: "Consultation Scope Not Found" };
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
        eyebrow={`${propertyTypeLabel} · Vastu Consultation Scope`}
        title={segment.title}
        description={segment.summary}
        breadcrumbs={[
          { label: "Vastu Services", href: "/services" },
          { label: segment.title },
        ]}
        imageUrl="/images/service-vastu-visit.jpg"
        imageAlt={`Directional floor plan assessment for ${segment.title}`}
      />

      <section className="bg-white py-16 lg:py-22">
        <div className="nv-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="nv-h3 text-[#202622]">
                  Key Vastu considerations for {segment.title}
                </h2>
                <p className="nv-prose mt-3">{segment.requirements_overview}</p>
              </div>

              <div className="border-t border-[#DDDCD4] pt-7">
                <h2 className="nv-h3 text-[#202622]">Consultation scope</h2>
                <p className="nv-prose mt-3">{segment.consultation_scope}</p>
              </div>

              <div className="border-t border-[#DDDCD4] pt-7">
                <h2 className="nv-h4 text-[#202622]">Applicable services</h2>
                <div className="mt-4 divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4]">
                  {services.map((svc) => (
                    <Link
                      key={svc.id}
                      href={`/services/${svc.slug}`}
                      className="group flex items-center justify-between py-3.5 text-[15px] font-medium text-[#202622] transition-colors hover:text-[#125D60]"
                    >
                      <span>{svc.title}</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#646B65] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#125D60]"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-[#DDDCD4] bg-[#F8F6F0] p-7">
                <h3 className="nv-h4 text-[#202622]">
                  Request a {segment.short_title} consultation
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#646B65]">
                  Share your floor plan or site details for a personalized
                  consultation.
                </p>
                <Link
                  href={`/book-consultation?propertyType=${encodeURIComponent(propertyTypeLabel)}`}
                  className="nv-btn-primary mt-6 w-full"
                >
                  Book a Consultation
                </Link>
              </div>
            </aside>
          </div>

          {others.length > 0 && (
            <div className="mt-14 border-t border-[#DDDCD4] pt-10">
              <h2 className="nv-h3 text-[#202622]">Other consultation categories</h2>
              <div className="mt-6 grid grid-cols-1 divide-y divide-[#DDDCD4] border-t border-b border-[#DDDCD4] md:grid-cols-3 md:divide-x md:divide-y-0">
                {others.map((o) => (
                  <Link
                    key={o.id}
                    href={`/spaces/${o.slug}`}
                    className="group p-5 transition-colors hover:bg-[#F8F6F0]"
                  >
                    <h3 className="nv-h4 text-[#202622] group-hover:text-[#125D60]">
                      {o.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] text-[#646B65]">{o.summary}</p>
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
