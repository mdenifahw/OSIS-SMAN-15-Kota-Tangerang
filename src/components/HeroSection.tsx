"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function HeroSection() {
  const { hero } = siteConfig;
  const slides = hero.slides;
  const total = slides.length;

  // Extended track: [...slides, slides[0]] so 1.7 -> 1.1 also slides seamlessly right-to-left
  const extendedSlides = [...slides, slides[0]];

  const [trackIndex, setTrackIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const activeDotIndex = trackIndex % total;

  const nextSlide = useCallback(() => {
    setEnableTransition(true);
    setTrackIndex((prev) => (prev >= total ? 1 : prev + 1));
  }, [total]);

  const prevSlide = useCallback(() => {
    setEnableTransition(true);
    setTrackIndex((prev) => (prev <= 0 ? total - 1 : prev - 1));
  }, [total]);

  const goToSlide = (idx: number) => {
    setEnableTransition(true);
    setTrackIndex(idx);
  };

  const handleTransitionEnd = () => {
    if (trackIndex === total) {
      setEnableTransition(false);
      setTrackIndex(0);
    }
  };

  useEffect(() => {
    if (!enableTransition) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setEnableTransition(true);
        });
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [enableTransition]);

  // Automatic Right-to-Left background slide every 4 seconds (4000ms)
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      nextSlide();
    }, hero.slideIntervalMs);

    return () => clearInterval(timer);
  }, [isPaused, nextSlide, hero.slideIntervalMs]);

  return (
    <section
      id="beranda"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[580px] sm:min-h-[650px] lg:min-h-[710px] flex items-center overflow-hidden bg-[#061326] text-white"
    >
      {/* Continuous Right-to-Left Sliding Background Track */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
          }}
          className={`flex h-full w-full will-change-transform ${
            enableTransition
              ? "transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
              : "transition-none"
          }`}
        >
          {extendedSlides.map((slide, idx) => (
            <div
              key={`${slide.id}-${idx}`}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              <img
                src={slide.src}
                alt={idx === 0 ? slide.alt : ""}
                fetchPriority={idx === 0 ? "high" : idx > 1 ? "low" : undefined}
                loading={idx > 1 ? "lazy" : undefined}
                width={1600}
                height={900}
                className="h-full w-full object-cover object-[center_42%] scale-[1.02]"
              />
            </div>
          ))}
        </div>

        {/* Multi-Layer Corporate Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061326]/92 via-[#0B213F]/72 to-[#061326]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/85 via-transparent to-[#061326]/30" />
      </div>

      {/* Left & Right Screen-Edge Slide Navigation Buttons */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Foto latar sebelumnya"
        className="absolute left-2.5 sm:left-5 lg:left-7 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/25 bg-[#061326]/55 text-white backdrop-blur-md hover:bg-blue-600 hover:border-blue-400 hover:scale-105 transition-all duration-200 shadow-lg"
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Foto latar berikutnya"
        className="absolute right-2.5 sm:right-5 lg:right-7 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/25 bg-[#061326]/55 text-white backdrop-blur-md hover:bg-blue-600 hover:border-blue-400 hover:scale-105 transition-all duration-200 shadow-lg"
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </button>

      {/* Main Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-14 sm:px-20 lg:px-20 pt-14 pb-20 sm:py-24">
        <div className="max-w-2xl">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-blue-200">
              {hero.eyebrow}
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 mt-5 text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-white">
            {hero.titleLine1}
            <span className="block mt-1 bg-gradient-to-r from-white via-blue-100 to-blue-300 bg-clip-text text-transparent">
              {hero.titleLine2}
            </span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-5 text-sm sm:text-base lg:text-lg text-slate-200/95 leading-relaxed max-w-xl">
            {hero.description}
          </p>

          <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 hover:bg-blue-500 transition-all duration-200"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 hover:border-white/60 transition-all duration-200"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom-Center Blue Slide Position Dots */}
      <div
        role="tablist"
        aria-label="Urutan foto latar beranda"
        className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#061326]/50 px-3.5 py-1.5 backdrop-blur-md shadow-lg"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeDotIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Tampilkan foto ke-${idx + 1}`}
              aria-current={isActive ? "true" : undefined}
              className="flex h-6 items-center justify-center px-0.5"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.75)]"
                    : "w-2 bg-white/40 hover:bg-white/75"
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
