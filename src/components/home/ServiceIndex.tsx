"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ServiceVisual } from "@/components/services/ServiceVisual";
import { TextLink } from "@/components/ui/Button";
import type { ServiceRecord } from "@/types/database";
import { cn } from "@/lib/utils";

/** Numbered service directory. Choosing a line opens it and changes the visual beside it. */
export function ServiceIndex({ services }: { services: ServiceRecord[] }) {
  const [activeId, setActiveId] = useState(services[0]?.id);
  const active = services.find((service) => service.id === activeId);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
      <ol className="border-t border-line lg:col-span-7">
        {services.map((service) => {
          const open = service.id === activeId;
          return (
            <li key={service.id} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`panel-${service.id}`}
                  onClick={() => setActiveId(service.id)}
                  className={cn(
                    "type-sub flex min-h-18 w-full items-center py-4 text-left transition-colors hover:text-teal",
                    open && "text-teal"
                  )}
                >
                  <span className="w-11 shrink-0 text-sm font-medium tracking-normal text-brass-deep tabular-nums lg:w-16">
                    {service.number_label}
                  </span>
                  <span className="flex-1">{service.title}</span>
                  <Plus
                    className={cn(
                      "size-5 shrink-0 stroke-[1.5] text-teal transition-[opacity,transform]",
                      open && "rotate-45 opacity-0"
                    )}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div
                id={`panel-${service.id}`}
                className={cn(
                  "grid transition-[grid-template-rows,visibility] duration-300",
                  open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden lg:pl-16">
                  <p className="max-w-[56ch] text-muted max-lg:pl-11">{service.short_description}</p>
                  <TextLink href={`/services/${service.slug}`} className="mt-4 mb-6 max-lg:ml-11">
                    {`Explore ${service.title}`}
                  </TextLink>
                  {open && (
                    <ServiceVisual slug={service.slug} sizes="100vw" className="mb-6 aspect-[4/3] lg:hidden" />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      {active && (
        <div className="hidden lg:col-span-5 lg:block">
          <ServiceVisual key={active.slug} slug={active.slug} className="fade sticky top-28 aspect-[4/5]" />
        </div>
      )}
    </div>
  );
}
