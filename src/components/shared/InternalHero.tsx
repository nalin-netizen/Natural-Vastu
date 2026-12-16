import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/Breadcrumbs";

interface InternalHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  imageUrl?: string | null;
  imageAlt?: string;
  asideSlot?: React.ReactNode;
}

export function InternalHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  imageUrl,
  imageAlt,
  asideSlot,
}: InternalHeroProps) {
  return (
    <section className="border-b border-[#D9DEDA] bg-[#F8F7F4] pt-10 pb-12 lg:pt-14 lg:pb-16">
      <div className="nv-container">
        <Breadcrumbs items={breadcrumbs} />
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className={imageUrl || asideSlot ? "lg:col-span-7" : "lg:col-span-9"}>
            {eyebrow && (
              <p className="nv-eyebrow mb-3 text-[#125D60]">{eyebrow}</p>
            )}
            <h1 className="nv-h1 text-[#202422]">{title}</h1>
            <p className="nv-prose mt-4">{description}</p>
          </div>

          {imageUrl ? (
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9DEDA] bg-[#EAE8E2]">
                <Image
                  src={imageUrl}
                  alt={imageAlt || title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              </div>
            </div>
          ) : asideSlot ? (
            <div className="lg:col-span-5">{asideSlot}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
