"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TextLink } from "@/components/ui/Button";
import type { ServiceRecord } from "@/types/database";
import { cn } from "@/lib/utils";

/** Signature six-service explorer with numbered rows, crossfading imagery, and keyboard navigation. */
export function ServiceIndex({ services }: { services: ServiceRecord[] }) {
  const [activeId, setActiveId] = useState(services[0]?.id);
  const [seen, setSeen] = useState([activeId]);
  const activeService = services.find((s) => s.id === activeId) ?? services[0];

  function select(id: string) {
    setActiveId(id);
    setSeen((ids) => (ids.includes(id) ? ids : [...ids, id]));
  }

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-14">
      <div className="flex flex-col lg:col-span-5">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-stone lg:aspect-auto lg:min-h-[420px] lg:flex-1">
          {services
            .filter((service) => seen.includes(service.id))
            .map((service) => (
              <Image
                key={service.id}
                src={service.image_url}
                alt={service.title}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className={cn(
                  "object-cover transition-all duration-500",
                  service.id === activeId ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                )}
              />
            ))}
          {activeService && (
            <div className="absolute right-0 bottom-0 left-0 border-t border-white/15 bg-[#173C3B]/88 px-5 py-3.5 text-white backdrop-blur-xs">
              <p className="eyebrow text-on-teal">Service {activeService.number_label}</p>
              <p className="mt-0.5 text-sm font-medium text-white">
                {activeService.intended_audience}
              </p>
            </div>
          )}
        </div>
      </div>

      <ol className="border-t border-line lg:col-span-7">
        {services.map((service) => {
          const active = service.id === activeId;
          return (
            <li
              key={service.id}
              className={cn(
                "border-b border-line transition-colors",
                active && "border-l-2 border-l-teal bg-ivory/65 pl-4"
              )}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={active}
                  aria-controls={`panel-${service.id}`}
                  onClick={() => select(service.id)}
                  className={cn(
                    "type-item flex min-h-16 w-full items-center justify-between gap-4 py-3 text-left font-semibold transition-colors hover:text-teal lg:min-h-18",
                    active && "text-teal"
                  )}
                >
                  <span className="flex items-center gap-5">
                    <span className="w-7 text-sm font-medium text-muted tabular-nums">
                      {service.number_label}
                    </span>
                    <span>{service.title}</span>
                  </span>
                  <ArrowRight
                    className={cn(
                      "size-4 shrink-0 transition-transform duration-200",
                      active ? "translate-x-0 text-teal" : "text-muted"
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
                <div className="overflow-hidden pr-4 pl-12">
                  <p className="type-small max-w-[54ch] text-muted">{service.short_description}</p>
                  <div className="mt-4 mb-6 flex flex-wrap items-center gap-6">
                    <TextLink href={`/services/${service.slug}`}>
                      {`Explore ${service.title}`}
                    </TextLink>
                    <TextLink href={`/book-consultation?service=${encodeURIComponent(service.title)}`}>
                      Enquire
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
