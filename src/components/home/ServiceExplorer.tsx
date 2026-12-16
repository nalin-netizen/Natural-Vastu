"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ServiceExplorerItem {
  num: string;
  title: string;
  shortDesc: string;
  imageUrl: string;
  imageAlt: string;
  href: string;
}

export function ServiceExplorer({ items }: { items: ServiceExplorerItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (items.length === 0) return null;
  const active = items[activeIdx] ?? items[0];
  if (!active) return null;

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx((idx + 1) % items.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx((idx - 1 + items.length) % items.length);
    }
  };

  return (
    <>
      {/* Desktop: Numbered Editorial Index + Large Cross-Fading Visual */}
      <div className="hidden grid-cols-12 items-start gap-12 lg:grid">
        <div
          className="col-span-7 border-t border-[#D9DEDA]"
          role="tablist"
          aria-label="Natural Vastu Services"
        >
          {items.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <div
                key={item.num}
                className={cn(
                  "border-b border-[#D9DEDA] transition-colors duration-200",
                  isSelected ? "bg-[#F7F6F2]/70" : "bg-white hover:bg-[#F7F6F2]/40"
                )}
              >
                <button
                  type="button"
                  role="tab"
                  id={`service-tab-${item.num}`}
                  aria-selected={isSelected}
                  aria-controls={`service-panel-${item.num}`}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="flex w-full items-baseline justify-between gap-6 px-3 py-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60]"
                >
                  <div className="flex items-baseline gap-6">
                    <span
                      className={cn(
                        "font-editorial text-[20px] tabular-nums transition-colors",
                        isSelected ? "text-[#125D60]" : "text-[#626A65]"
                      )}
                    >
                      {item.num}
                    </span>
                    <span
                      className={cn(
                        "text-[22px] tracking-[-0.015em] transition-colors",
                        isSelected
                          ? "font-medium text-[#1D211F]"
                          : "font-normal text-[#1D211F]/80"
                      )}
                    >
                      {item.title}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "text-[12px] font-medium tracking-wider uppercase transition-opacity",
                      isSelected ? "text-[#125D60] opacity-100" : "text-[#626A65] opacity-60"
                    )}
                  >
                    {isSelected ? "Selected" : "Inspect"}
                  </span>
                </button>

                {isSelected && (
                  <div
                    id={`service-panel-${item.num}`}
                    role="tabpanel"
                    aria-labelledby={`service-tab-${item.num}`}
                    className="nv-fade-swap px-3 pt-0 pb-6 pl-[calc(0.75rem+2.75rem)]"
                  >
                    <p className="max-w-lg text-[15px] leading-relaxed text-[#626A65]">
                      {item.shortDesc}
                    </p>
                    <div className="mt-4">
                      <Link href={item.href} className="group nv-link">
                        <span>Explore {item.title}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D9DEDA] bg-[#EDEEE9]">
            {items.map((item, idx) => (
              <Image
                key={item.num}
                src={item.imageUrl}
                alt={item.imageAlt}
                fill
                loading="eager"
                className={cn(
                  "object-cover transition-opacity duration-500 ease-out",
                  idx === activeIdx ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none"
                )}
                sizes="38vw"
              />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between text-[13px] text-[#626A65]">
            <span>
              {active.num} — {active.title}
            </span>
            <Link
              href={active.href}
              className="font-medium text-[#125D60] hover:text-[#173C3B]"
            >
              Details &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile: Clean Image-Led Accordion */}
      <div className="border-t border-[#D9DEDA] lg:hidden">
        {items.map((item, idx) => {
          const isOpen = idx === activeIdx;
          return (
            <div key={item.num} className="border-b border-[#D9DEDA]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveIdx(idx)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-[#125D60]"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-editorial text-[18px] text-[#125D60]">
                    {item.num}
                  </span>
                  <span className="text-[18px] font-medium text-[#1D211F]">
                    {item.title}
                  </span>
                </div>
                {isOpen ? (
                  <Minus className="h-4 w-4 shrink-0 text-[#125D60]" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4 shrink-0 text-[#626A65]" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div className="nv-fade-swap pb-5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9DEDA] bg-[#EDEEE9]">
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fill
                      loading="eager"
                      className="object-cover"
                      sizes="92vw"
                    />
                  </div>
                  <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#626A65]">
                    {item.shortDesc}
                  </p>
                  <div className="mt-3">
                    <Link href={item.href} className="group nv-link">
                      <span>Explore {item.title}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
