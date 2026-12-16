"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  id: string;
  tag: string;
  headline: string;
  supportingCopy: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  imageAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "residential",
    tag: "Residential Vastu",
    headline: "Every space has a direction.",
    supportingCopy: "Personalized Vastu guidance for the spaces you call home.",
    ctaLabel: "Explore Residential Vastu",
    ctaHref: "/spaces/residential",
    imageUrl: "/images/hero-indian-home.jpg",
    imageAlt:
      "Contemporary Indian residence with warm sandstone, timber architectural louvers, and sunlit courtyard",
  },
  {
    id: "commercial",
    tag: "Commercial Vastu",
    headline: "A considered approach to every workspace.",
    supportingCopy: "Vastu consultancy tailored to offices and commercial environments.",
    ctaLabel: "Explore Commercial Vastu",
    ctaHref: "/spaces/commercial",
    imageUrl: "/images/hero-commercial.jpg",
    imageAlt:
      "Calm sunlit modern executive workspace with natural teak joinery and stone surfaces",
  },
  {
    id: "industrial",
    tag: "Industrial Vastu",
    headline: "Guidance for spaces built at scale.",
    supportingCopy:
      "Property-specific Vastu consultation for industrial environments.",
    ctaLabel: "Explore Industrial Vastu",
    ctaHref: "/spaces/industrial",
    imageUrl: "/images/hero-industrial.jpg",
    imageAlt:
      "Clean contemporary industrial campus and facility bathed in natural morning daylight",
  },
];

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[active] ?? HERO_SLIDES[0];
  if (!current) return null;

  const goPrev = () =>
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Natural Vastu Property Spaces Hero"
      className="relative w-full overflow-hidden bg-[#171A19]"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goPrev();
        else if (e.key === "ArrowRight") goNext();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 48) {
          if (delta > 0) goPrev();
          else goNext();
        }
      }}
    >
      <div className="relative h-[540px] w-full sm:h-[600px] lg:h-[670px]">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== active}
            className={cn(
              "absolute inset-0 transition-opacity duration-500 ease-out",
              idx === active ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
            )}
          >
            <Image
              src={slide.imageUrl}
              alt={slide.imageAlt}
              fill
              priority={idx === 0}
              loading="eager"
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        ))}

        {/* Restrained architectural scrim solely for high-contrast legible foreground text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#101413]/82 via-[#101413]/38 to-[#101413]/15"
        />

        {/* Foreground Content */}
        <div className="nv-container relative z-30 flex h-full flex-col justify-end pb-9 sm:pb-12 lg:pb-14">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[12px] font-medium tracking-[0.12em] text-white/85 uppercase">
                0{active + 1} — {current.tag}
              </p>

              {active === 0 ? (
                <h1 className="nv-hero-heading mt-3 max-w-3xl text-white">
                  {current.headline}
                </h1>
              ) : (
                <h2 className="nv-hero-heading mt-3 max-w-3xl text-white">
                  {current.headline}
                </h2>
              )}

              <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-white/90 sm:text-[17px]">
                {current.supportingCopy}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  href={current.ctaHref}
                  className="group inline-flex h-[48px] items-center gap-2 rounded-[2px] bg-[#125D60] px-6 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#173C3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Minimal Accessible Slide Controls */}
            <div className="flex items-center justify-between gap-4 border-t border-white/25 pt-4 lg:col-span-4 lg:justify-end lg:border-t-0 lg:pt-0">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`View slide 0${idx + 1}: ${s.tag}`}
                    aria-current={idx === active ? "true" : undefined}
                    onClick={() => setActive(idx)}
                    className={cn(
                      "h-1.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                      idx === active
                        ? "w-8 bg-white"
                        : "w-3 bg-white/45 hover:bg-white/75"
                    )}
                  />
                ))}
              </div>

              <span className="font-editorial text-[18px] text-white/90 tabular-nums">
                0{active + 1} / 0{HERO_SLIDES.length}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/30 bg-[#101413]/45 text-white transition-colors hover:border-white hover:bg-[#101413]/75 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/30 bg-[#101413]/45 text-white transition-colors hover:border-white hover:bg-[#101413]/75 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-pressed={paused}
                  aria-label={paused ? "Resume slide rotation" : "Pause slide rotation"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/30 bg-[#101413]/45 text-white transition-colors hover:border-white hover:bg-[#101413]/75 focus-visible:outline-2 focus-visible:outline-white"
                >
                  {paused ? (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
