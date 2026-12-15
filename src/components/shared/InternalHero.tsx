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
    <section className="border-b border-[#DDE2DF] bg-[#F5F4F0] py-12 lg:py-18">
      <div className="nv-container">
        <Breadcrumbs items={breadcrumbs} />
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className={imageUrl || asideSlot ? "lg:col-span-7" : "lg:col-span-9"}>
            {eyebrow && <p className="nv-eyebrow mb-3">{eyebrow}</p>}
            <h1 className="nv-h1 text-[#202422]">{title}</h1>
            <p className="nv-prose mt-4">{description}</p>
          </div>

          {imageUrl && (
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#DDE2DF] bg-white">
                <Image
                  src={imageUrl}
                  alt={imageAlt || title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
              </div>
            </div>
          )}

          {!imageUrl && asideSlot && (
            <div className="lg:col-span-5">{asideSlot}</div>
          )}
        </div>
      </div>
    </section>
  );
}
