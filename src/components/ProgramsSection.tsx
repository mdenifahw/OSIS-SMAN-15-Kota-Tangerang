"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Calendar, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";

export function ProgramsSection() {
  const { programs } = siteConfig;
  const items = programs.items;
  const total = items.length;

  // Append clone of item 0 so wrapping from last -> first also slides smoothly right-to-left
  const extendedItems = [...items, items[0]];

  const [trackIndex, setTrackIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const activeIndex = trackIndex % total;

  const nextSlide = useCallback(() => {
    setEnableTransition(true);
    setTrackIndex((prev) => (prev >= total ? 1 : prev + 1));
  }, [total]);

  const prevSlide = useCallback(() => {
    setHasInteracted(true);
    setEnableTransition(true);
    setTrackIndex((prev) => (prev <= 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleManualNext = () => {
    setHasInteracted(true);
    nextSlide();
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

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      nextSlide();
    }, programs.autoSlideIntervalMs);

    return () => clearInterval(timer);
  }, [isPaused, nextSlide, programs.autoSlideIntervalMs]);

  return (
    <section
      id="program"
      aria-roledescription="carousel"
      aria-label="Program Kerja Unggulan OSIS SMAN 15 Kota Tangerang"
      className="bg-slate-50 py-20 sm:py-24 lg:py-28 border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100/80 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              {programs.eyebrow}
            </p>
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B213F]">
            {programs.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {programs.subtitle}
          </p>
        </Reveal>

        {/* Full-Width 1-Photo Showcase Slider Container */}
        <Reveal delayMs={120} className="mt-10">
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-[#061326] shadow-2xl shadow-slate-900/10"
          >
            {/* Floating Left / Right Overlay Buttons on the Full Photo */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Geser ke program sebelumnya"
              className="flex absolute left-3 sm:left-4 top-1/3 sm:top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/25 bg-[#061326]/65 text-white backdrop-blur-md hover:bg-blue-600 hover:border-blue-500 transition-all shadow-lg"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleManualNext}
              aria-label="Geser ke program berikutnya"
              className="flex absolute right-3 sm:right-4 top-1/3 sm:top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/25 bg-[#061326]/65 text-white backdrop-blur-md hover:bg-blue-600 hover:border-blue-500 transition-all shadow-lg"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>

            {/* Sliding Track (Right-to-Left) */}
            <div
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
              }}
              className={`flex w-full will-change-transform ${
                enableTransition
                  ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : "transition-none"
              }`}
            >
              {extendedItems.map((item, idx) => (
                <article
                  key={`${item.id}-${idx}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${(idx % total) + 1} dari ${total}: ${item.title}`}
                  className="relative w-full shrink-0"
                >
                  {/* Full Large Photo Area */}
                  <div className="relative aspect-[16/11] sm:aspect-[16/9] lg:aspect-[21/10] w-full overflow-hidden bg-slate-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      width={1400}
                      height={780}
                      className="h-full w-full object-cover object-[center_45%]"
                    />

                    {/* Refined Bottom Gradient Overlay for Desktop Integrated Caption */}
                    <div
                      aria-hidden="true"
                      className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#061326] via-[#061326]/55 to-transparent"
                    />

                    {/* Top Floating Category & Schedule Badges */}
                    <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-blue-600/90 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-md shadow-sm">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#061326]/75 px-3 py-1 text-xs font-semibold text-slate-100 backdrop-blur-md">
                        <Calendar className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                        <span>{item.schedule}</span>
                      </span>
                    </div>

                    {/* Desktop Overlay Description Panel */}
                    <div className="hidden md:flex absolute inset-x-0 bottom-0 p-8 lg:p-10 flex-col justify-end text-white">
                      <div className="max-w-3xl">
                        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-blue-300">
                          <span>
                            Program {String((idx % total) + 1).padStart(2, "0")} /{" "}
                            {String(total).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm lg:text-base text-slate-200/95 leading-relaxed">
                          {item.description}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-2.5">
                          {item.highlights.map((hl) => (
                            <span
                              key={hl}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur-xs"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                              <span>{hl}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mobile / Small Tablet Dedicated Description Panel below Full Photo */}
                  <div className="md:hidden bg-[#0B213F] p-5 sm:p-6 text-white">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-blue-300">
                      Program {String((idx % total) + 1).padStart(2, "0")} dari{" "}
                      {String(total).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 text-lg sm:text-xl font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.map((hl) => (
                        <span
                          key={hl}
                          className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-blue-100"
                        >
                          <CheckCircle2 className="h-3 w-3 text-blue-300" aria-hidden="true" />
                          <span>{hl}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Polite Screen Reader Announcement */}
          <p className="visually-hidden" role="status" aria-live="polite">
            {hasInteracted
              ? `Menampilkan program ${activeIndex + 1} dari ${total}: ${items[activeIndex].title}`
              : ""}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
