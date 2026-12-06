"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function TestimonialsSection() {
  const { testimonials } = siteConfig;
  const total = testimonials.items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const goTo = (index: number) => {
    setHasInteracted(true);
    setActiveIndex((index + total) % total);
  };

  const current = testimonials.items[activeIndex];

  return (
    <section
      id="testimoni"
      className="bg-slate-50 py-16 sm:py-20"
      aria-roledescription="carousel"
      aria-label="Testimoni Tentang OSIS SMAN 15 Kota Tangerang"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
            {testimonials.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B213F]">
            {testimonials.title}
          </h2>
        </div>

        {/* Quote Card */}
        <div className="relative mt-10">
          <div
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeIndex + 1} dari ${total}`}
            className="relative rounded-2xl border border-slate-200/80 bg-white px-6 py-8 sm:px-12 sm:py-10 shadow-sm text-center"
          >
            <Quote
              className="mx-auto sm:mx-0 sm:absolute sm:top-7 sm:left-8 h-8 w-8 text-blue-600/80 mb-3 sm:mb-0"
              aria-hidden="true"
            />

            <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl mx-auto">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-6 flex items-center justify-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B213F] text-xs font-bold text-white shadow-xs"
              >
                {current.initials}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-[#0B213F]">{current.name}</p>
                <p className="text-xs text-slate-500">{current.role}</p>
              </div>
            </div>
          </div>

          {/* Polite status region for screen readers */}
          <p className="visually-hidden" role="status" aria-live="polite">
            {hasInteracted ? `Testimoni ${activeIndex + 1} dari ${total}: ${current.name}` : ""}
          </p>

          {/* Controls & Markers */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Testimoni sebelumnya"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors shadow-xs"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <nav aria-label="Pilih testimoni" className="flex items-center gap-1.5">
              {testimonials.items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Lihat testimoni dari ${item.name}`}
                    aria-current={isActive ? "true" : undefined}
                    className="flex h-6 w-6 items-center justify-center rounded-full"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all ${
                        isActive ? "w-5 bg-blue-600" : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Testimoni berikutnya"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors shadow-xs"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
