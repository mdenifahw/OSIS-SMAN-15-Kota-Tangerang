"use client";

import { useRef, useState } from "react";
import { siteConfig } from "@/data/siteConfig";

export function ProgramsSection() {
  const { programs } = siteConfig;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const width = track.clientWidth;
    if (width === 0) return;
    const idx = Math.round(track.scrollLeft / width);
    if (idx !== activeIndex && idx >= 0 && idx < programs.items.length) {
      setActiveIndex(idx);
    }
  };

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <section id="program" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
            {programs.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B213F]">
            {programs.title}
          </h2>
        </div>

        {/* Desktop 3-column Grid */}
        <div className="mt-10 hidden md:grid md:grid-cols-3 gap-7">
          {programs.items.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  width={800}
                  height={450}
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#0B213F]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-blue-600">
                {item.category}
              </p>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Mobile Scroll-Snap Carousel (matching mobile reference) */}
        <div
          className="mt-8 md:hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label="Program Kerja Unggulan"
        >
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="carousel-track gap-4"
            tabIndex={0}
            aria-label="Daftar Program Kerja"
          >
            {programs.items.map((item, idx) => (
              <article
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} dari ${programs.items.length}`}
                className="w-full shrink-0 snap-center"
              >
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    width={800}
                    height={450}
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <h3 className="mt-3.5 text-base font-bold text-[#0B213F]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-blue-600">
                  {item.category}
                </p>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          {/* Mobile Marker Dots */}
          <nav
            aria-label="Pilih slide program kerja"
            className="mt-5 flex items-center justify-center gap-2"
          >
            {programs.items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Lihat ${item.title}`}
                  aria-current={isActive ? "true" : undefined}
                  className="flex h-6 w-6 items-center justify-center rounded-full"
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      isActive ? "w-5 bg-blue-600" : "w-2 bg-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}
