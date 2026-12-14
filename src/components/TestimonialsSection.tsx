"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, UserRound } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";

export function TestimonialsSection() {
  const { testimonials } = siteConfig;
  const total = testimonials.items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const goTo = (index: number) => {
    setHasInteracted(true);
    setActiveIndex((index + total) % total);
  };

  const current = testimonials.items[activeIndex];
  const hasValidPhoto =
    Boolean(current.photo && current.photo.trim() !== "") &&
    !failedPhotos[current.id];

  return (
    <section
      id="testimoni"
      className="relative bg-white border-t border-slate-200/80 py-20 sm:py-24 lg:py-28 overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Sambutan Tentang OSIS SMAN 15 Kota Tangerang"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              {testimonials.eyebrow}
            </p>
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B213F]">
            {testimonials.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            {testimonials.subtitle}
          </p>
        </Reveal>

        {/* Executive Split Quote + Portrait Photo Card */}
        <Reveal delayMs={120} className="relative mt-12">
          <div
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeIndex + 1} dari ${total}: ${current.name}`}
            className="overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-50/60 p-6 sm:p-8 lg:p-10 shadow-lg shadow-slate-900/5"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Dedicated Speaker Photo Space */}
              <div className="md:col-span-4 flex justify-center">
                <div className="relative w-44 sm:w-52 md:w-full max-w-[230px] aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#0B213F] via-[#102E57] to-blue-700 shadow-md">
                  {hasValidPhoto ? (
                    <img
                      src={current.photo}
                      alt={`Foto ${current.name}`}
                      width={400}
                      height={500}
                      onError={() =>
                        setFailedPhotos((prev) => ({ ...prev, [current.id]: true }))
                      }
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    /* Clean Corporate Portrait Placeholder until photo path is filled in siteConfig.ts */
                    <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center text-white">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-xs shadow-inner">
                        <UserRound className="h-10 w-10 text-blue-200" aria-hidden="true" />
                      </div>
                      <span className="mt-3 rounded-md bg-white/15 px-2.5 py-0.5 text-xs font-extrabold tracking-wider text-blue-100">
                        {current.initials}
                      </span>
                      <p className="mt-2 text-xs font-medium text-blue-200/85">
                        {current.name}
                      </p>
                    </div>
                  )}

                  {/* Decorative Corner Accent */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#061326]/65 to-transparent"
                  />
                </div>
              </div>

              {/* Quote & Credentials Column */}
              <div className="md:col-span-8 flex flex-col justify-between text-center md:text-left">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 mb-5">
                    <Quote className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <blockquote className="text-base sm:text-lg lg:text-xl font-medium text-slate-800 leading-relaxed">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-7 border-t border-slate-200/80 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-base font-extrabold text-[#0B213F]">
                      {current.name}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-medium text-blue-600">
                      {current.role}
                    </p>
                  </div>

                  {/* Slide Counter Pill */}
                  <span className="self-center sm:self-auto inline-flex items-center rounded-lg bg-white border border-slate-200 px-3 py-1 text-xs font-bold tabular-nums text-slate-500">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Polite status region for screen readers */}
          <p className="visually-hidden" role="status" aria-live="polite">
            {hasInteracted
              ? `Testimoni ${activeIndex + 1} dari ${total}: ${current.name}`
              : ""}
          </p>

          {/* Controls & Markers */}
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Testimoni sebelumnya"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B213F] hover:bg-[#0B213F] hover:text-white hover:border-[#0B213F] transition-all shadow-2xs"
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
                    className="flex h-7 w-7 items-center justify-center rounded-full"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-6 bg-blue-600"
                          : "w-2 bg-slate-300 hover:bg-slate-400"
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
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B213F] hover:bg-[#0B213F] hover:text-white hover:border-[#0B213F] transition-all shadow-2xs"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
