"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ServiceExplorerItem {
  num: string;
  title: string;
  shortDesc: string;
  imageUrl: string;
  imageAlt: string;
  href: string;
}

/**
 * V13.0 Section 16 — Interactive Numbered Vastu Services Index:
 * Displays all six primary services without identical rounded card grids.
 */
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
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIdx(items.length - 1);
    }
  };

  return (
    <>
      {/* Desktop: Left 45% Service Visual + Right 55% Numbered 01-06 Index */}
      <div className="hidden items-start gap-10 lg:grid lg:grid-cols-[45fr_55fr] xl:gap-14">
        <div className="min-w-0">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#DDDCD4] bg-[#E9E2D5]">
            {items.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <Image
                  key={item.num}
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  fill
                  loading="eager"
                  style={{
                    transition:
                      "opacity 400ms cubic-bezier(0.22, 1, 0.36, 1), transform 400ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={cn(
                    "object-cover",
                    isSelected
                      ? "z-10 scale-100 opacity-100"
                      : "pointer-events-none z-0 scale-[1.02] opacity-0"
                  )}
                  sizes="(max-width: 1280px) 42vw, 38vw"
                />
              );
            })}
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-4 border-t border-[#DDDCD4] pt-3 text-[13px] text-[#646B65]">
            <span key={active.num} className="nv-fade-swap font-medium text-[#202622]">
              {active.num} · {active.title}
            </span>
            <Link
              href={active.href}
              className="group inline-flex items-center gap-1.5 font-semibold text-[#125D60] transition-colors duration-180 hover:text-[#173C3B]"
            >
              <span>Service Details</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-180 group-hover:translate-x-[4px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div
          className="border-t border-[#DDDCD4]"
          role="tablist"
          aria-label="Natural Vastu Services"
        >
          {items.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <div
                key={item.num}
                className={cn(
                  "relative border-b border-[#DDDCD4] transition-colors duration-200",
                  isSelected ? "bg-white" : "bg-transparent hover:bg-white/70"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-0 bottom-0 left-0 w-[2.5px] origin-top bg-[#125D60] transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isSelected ? "scale-y-100" : "scale-y-0"
                  )}
                />
                <button
                  type="button"
                  role="tab"
                  id={`service-tab-${item.num}`}
                  aria-selected={isSelected}
                  aria-controls={`service-panel-${item.num}`}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="group flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#125D60]"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={cn(
                        "text-[13px] font-semibold tabular-nums transition-colors duration-180",
                        isSelected ? "text-[#125D60]" : "text-[#646B65]"
                      )}
                    >
                      {item.num}
                    </span>
                    <span
                      className={cn(
                        "text-[21px] tracking-[-0.015em] transition-colors duration-180",
                        isSelected
                          ? "font-semibold text-[#202622]"
                          : "font-medium text-[#202622]/85 group-hover:text-[#125D60]"
                      )}
                    >
                      {item.title}
                    </span>
                  </div>

                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-200",
                      isSelected
                        ? "translate-x-1 text-[#125D60]"
                        : "text-[#646B65] group-hover:translate-x-1 group-hover:text-[#125D60]"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {isSelected && (
                  <div
                    id={`service-panel-${item.num}`}
                    role="tabpanel"
                    aria-labelledby={`service-tab-${item.num}`}
                    className="nv-fade-swap px-5 pt-0 pb-6 pl-[calc(1.25rem+2.5rem)]"
                  >
                    <p className="max-w-lg text-[15px] leading-relaxed text-[#646B65]">
                      {item.shortDesc}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-6">
                      <Link href={item.href} className="group nv-link">
                        <span>Explore {item.title}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-180 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href={`/book-consultation?service=${encodeURIComponent(item.title)}`}
                        className="text-[13.5px] font-medium text-[#646B65] underline-offset-4 transition-colors hover:text-[#202622] hover:underline"
                      >
                        Book Consultation
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile: Clean Expandable Service Accordion */}
      <div className="border-t border-[#DDDCD4] lg:hidden">
        {items.map((item, idx) => {
          const isOpen = idx === activeIdx;
          return (
            <div key={item.num} className="border-b border-[#DDDCD4]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveIdx(idx)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#125D60]"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-[13px] font-semibold text-[#125D60] tabular-nums">
                    {item.num}
                  </span>
                  <span
                    className={cn(
                      "text-[18px] transition-colors",
                      isOpen ? "font-semibold text-[#202622]" : "font-medium text-[#202622]"
                    )}
                  >
                    {item.title}
                  </span>
                </div>
                {isOpen ? (
                  <Minus className="h-4 w-4 shrink-0 text-[#125D60]" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4 shrink-0 text-[#646B65]" aria-hidden="true" />
                )}
              </button>

              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <div className="pb-5">
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DDDCD4] bg-[#E9E2D5]">
                      <Image
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        fill
                        loading="eager"
                        className="object-cover"
                        sizes="92vw"
                      />
                    </div>
                    <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#646B65]">
                      {item.shortDesc}
                    </p>
                    <div className="mt-3.5 flex flex-wrap items-center gap-5">
                      <Link
                        href={item.href}
                        tabIndex={isOpen ? 0 : -1}
                        className="group nv-link"
                      >
                        <span>Explore {item.title}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/book-consultation?service=${encodeURIComponent(item.title)}`}
                        tabIndex={isOpen ? 0 : -1}
                        className="text-[13.5px] font-medium text-[#646B65] underline-offset-4 hover:text-[#202622] hover:underline"
                      >
                        Book Consultation
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
