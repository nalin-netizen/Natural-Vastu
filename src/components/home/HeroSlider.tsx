"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { usePrefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface HeroSlide {
  num: string;
  label: string;
  contextNote: string;
  imageUrl: string;
  imageAlt: string;
  href: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    num: "01",
    label: "Residential Spaces",
    contextNote:
      "Sunlit homes, villas, and apartments aligned around natural daylight, orientation, and calm living flow.",
    imageUrl: "/images/hero-indian-home.jpg",
    imageAlt:
      "Contemporary Indian residence in natural sandstone, timber louvers, and sunlit courtyard greenery",
    href: "/spaces/residential",
  },
  {
    num: "02",
    label: "Commercial Spaces",
    contextNote:
      "Offices, studios, clinics, and showrooms structured for clear circulation, client welcome, and daily focus.",
    imageUrl: "/images/hero-commercial.jpg",
    imageAlt:
      "Warm sandstone and timber architectural conference workspace bathed in natural daylight",
    href: "/spaces/commercial",
  },
  {
    num: "03",
    label: "Industrial Spaces",
    contextNote:
      "Factories, warehouses, and manufacturing facilities planned across entry gates, production bays, and utilities.",
    imageUrl: "/images/hero-industrial.jpg",
    imageAlt:
      "Contemporary industrial manufacturing facility with clean architectural concrete and timber louvers",
    href: "/spaces/industrial",
  },
] as const;

const AUTOPLAY_INTERVAL_MS = 6500;

/**
 * V12 Cinematic Full-Width Architectural Hero:
 * - 3 photographic states (Residential, Commercial, Industrial)
 * - Manual prev/next, numbered progress tabs, touch swipe, keyboard arrows, pause/play
 * - Subtle desktop-only scroll depth (max ~4.5vh), disabled on mobile & reduced motion
 */
export function HeroSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const activeSlide = HERO_SLIDES[activeIdx] ?? HERO_SLIDES[0];

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const goPrev = () => {
    setActiveIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  useEffect(() => {
    if (reducedMotion || isPaused || isInteracting) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [reducedMotion, isPaused, isInteracting]);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = mediaLayerRef.current;
      if (!el) return;
      if (!mqDesktop.matches) {
        el.style.transform = "";
        return;
      }
      const maxScroll = Math.max(1, window.innerHeight * 0.75);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const shiftVh = progress * 4.5;
      el.style.transform = `translate3d(0, ${shiftVh.toFixed(3)}vh, 0)`;
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    mqDesktop.addEventListener("change", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      mqDesktop.removeEventListener("change", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (!activeSlide) return null;

  return (
    <section
      aria-label="Natural Vastu Architectural Highlights"
      className="relative flex min-h-[90svh] w-full flex-col justify-end overflow-hidden bg-[#171B19] pt-24 pb-8 text-white sm:pb-12 lg:h-[94svh] lg:min-h-[680px] lg:max-h-[960px] lg:pt-28 lg:pb-14"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocus={() => setIsInteracting(true)}
      onBlur={() => setIsInteracting(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        }
      }}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartXRef.current;
        const endX = e.changedTouches[0]?.clientX;
        touchStartXRef.current = null;
        if (startX === null || endX === undefined) return;
        const delta = startX - endX;
        if (Math.abs(delta) > 40) {
          if (delta > 0) goNext();
          else goPrev();
        }
      }}
    >
      {/* Full-bleed crossfading architectural photography */}
      <div
        ref={mediaLayerRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={slide.num}
              aria-hidden={!isCurrent}
              style={{
                transition:
                  "opacity 850ms cubic-bezier(0.22, 1, 0.36, 1), transform 950ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className={cn(
                "absolute inset-0",
                isCurrent
                  ? "z-10 scale-100 opacity-100"
                  : "z-0 scale-[1.04] opacity-0"
              )}
            >
              <Image
                src={slide.imageUrl}
                alt={slide.imageAlt}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "auto"}
                className={cn(
                  "object-cover",
                  idx === 0
                    ? "object-[58%_center] sm:object-center"
                    : "object-center"
                )}
                sizes="100vw"
              />
            </div>
          );
        })}

        {/* Controlled architectural scrim for WCAG AA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-[#101413]/90 via-[#101413]/48 to-[#101413]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-r from-[#101413]/72 via-[#101413]/28 to-transparent"
        />
      </div>

      {/* Foreground Content */}
      <div className="nv-container relative z-30 w-full">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Headline & Actions */}
          <div className="lg:col-span-8">
            <div className="nv-hero-step-1 flex items-center gap-3 text-[12px] font-medium tracking-[0.12em] text-white/85 uppercase">
              <span className="tabular-nums text-[#7AD3D6]">
                {activeSlide.num} / 0{HERO_SLIDES.length}
              </span>
              <span aria-hidden="true" className="h-[1px] w-6 bg-white/40" />
              <Link
                href={activeSlide.href}
                className="underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {activeSlide.label}
              </Link>
            </div>

            <h1 className="nv-hero-heading nv-hero-step-2 mt-4 max-w-[14ch] text-white">
              Every space has a direction.
            </h1>

            <p className="nv-hero-step-3 mt-5 max-w-[54ch] text-[15.5px] leading-relaxed text-white/90 sm:text-[17px]">
              Personalized Vastu and Astrology consultancy for the spaces where we
              live and work.
            </p>

            <p
              key={activeSlide.num}
              className="nv-fade-swap mt-2.5 hidden max-w-[56ch] text-[14px] text-white/75 sm:block"
            >
              {activeSlide.contextNote}
            </p>

            <div className="nv-hero-step-4 mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8">
              <LinkButton href="/book-consultation" variant="primary" arrow="up-right">
                Book a Consultation
              </LinkButton>
              <LinkButton href="/services" variant="secondary-light" arrow="right">
                Explore Our Expertise
              </LinkButton>
            </div>
          </div>

          {/* Slide Controller & Scroll Discovery */}
          <div className="flex flex-col justify-between gap-6 border-t border-white/20 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {/* Numbered Slide Selector */}
            <div
              role="tablist"
              aria-label="Architectural Space States"
              className="grid grid-cols-3 gap-2"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={slide.num}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIdx(idx)}
                    className={cn(
                      "group relative border-t pt-2.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
                      isSelected
                        ? "border-white text-white"
                        : "border-white/30 text-white/65 hover:border-white/65 hover:text-white/90"
                    )}
                  >
                    <span className="block text-[11px] font-semibold tracking-wider tabular-nums">
                      {slide.num}
                    </span>
                    <span className="mt-0.5 block truncate text-[12.5px] font-medium">
                      {slide.label.replace(" Spaces", "")}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Prev / Next / Pause + Scroll Cue */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous architectural slide"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/30 bg-white/5 text-white transition-colors duration-180 hover:border-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next architectural slide"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/30 bg-white/5 text-white transition-colors duration-180 hover:border-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {!reducedMotion && (
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? "Resume hero slideshow" : "Pause hero slideshow"}
                    aria-pressed={isPaused}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/30 bg-white/5 text-white transition-colors duration-180 hover:border-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {isPaused ? (
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>

              <a
                href="#introduction"
                className="group hidden items-center gap-2 text-[12px] font-medium tracking-[0.08em] text-white/80 uppercase transition-colors hover:text-white sm:inline-flex"
              >
                <span>Scroll</span>
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
