"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { TextLink } from "@/components/ui/Button";
import { LoadingImage } from "@/components/ui/LoadingImage";
import type { ServiceRecord } from "@/types/database";
import { cn } from "@/lib/utils";

/** Numbered service list. Selecting a row opens it and crossfades the photograph beside it. */
export function ServiceIndex({ services }: { services: ServiceRecord[] }) {
  const [activeId, setActiveId] = useState(services[0]?.id);
  const [seen, setSeen] = useState([activeId]);

  function select(id: string) {
    setActiveId(id);
    setSeen((ids) => (ids.includes(id) ? ids : [...ids, id]));
  }

  return (
    <div className="grid gap-8 md:grid-cols-12 lg:gap-16">
      <div className="relative aspect-[3/2] overflow-hidden rounded-base bg-skeleton md:col-span-5 md:aspect-auto">
        {services
          .filter((service) => seen.includes(service.id))
          .map((service) => (
            <LoadingImage
              key={service.id}
              src={service.image_url}
              alt={service.id === activeId ? service.title : ""}
              fill
              sizes="(min-width: 768px) 42vw, 100vw"
              className={cn(
                "object-cover transition-opacity duration-500",
                service.id === activeId ? "opacity-100" : "opacity-0"
              )}
            />
          ))}
      </div>

      <ol className="border-t border-line md:col-span-7">
        {services.map((service) => {
          const active = service.id === activeId;
          return (
            <li key={service.id} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`panel-${service.id}`}
                  onClick={() => select(service.id)}
                  className={cn(
                    "type-item flex min-h-16 w-full items-center py-3 text-left transition-colors hover:text-teal",
                    active && "text-teal"
                  )}
                >
                  <span className="w-10 shrink-0 text-sm font-medium text-muted tabular-nums lg:w-14">
                    {service.number_label}
                  </span>
                  <span className="flex-1">{service.title}</span>
                  <Plus
                    className={cn(
                      "size-5 shrink-0 stroke-[1.5] text-teal transition-[opacity,transform]",
                      active && "rotate-45 opacity-0"
                    )}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div
                id={`panel-${service.id}`}
                className={cn(
                  "grid transition-[grid-template-rows,visibility] duration-300",
                  active ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden pl-10 lg:pl-14">
                  <p className="type-small max-w-[60ch] text-muted">{service.overview}</p>
                  <div className="mt-4 mb-6">
                    <TextLink href={`/services/${service.slug}`}>
                      {`Explore ${service.title}`}
                    </TextLink>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
