import Link from "next/link";
import { Award, Users, ShieldCheck, Network, ArrowRight } from "lucide-react";
import { siteConfig, type StatItem } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";

function StatIcon({ icon }: { icon: StatItem["icon"] }) {
  switch (icon) {
    case "award":
      return <Award className="h-5 w-5 text-blue-600" aria-hidden="true" />;
    case "users":
      return <Users className="h-5 w-5 text-blue-600" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5 text-blue-600" aria-hidden="true" />;
  }
}

export function AboutSection() {
  const { about, brand } = siteConfig;

  return (
    <section id="tentang" className="relative bg-white py-20 sm:py-24 lg:py-28 overflow-hidden">
      {/* Subtle Corporate Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-corporate-grid opacity-60"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Vision, Stats & Dedicated Hierarchy Page Button */}
          <Reveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-100 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                {about.eyebrow}
              </p>
            </div>

            <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B213F] leading-tight">
              {about.titleLine1}
              <br />
              <span className="text-blue-600">{about.titleLine2}</span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {about.description}
            </p>

            {/* 3-Column Corporate Metrics */}
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
              {about.stats.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:p-4 hover:border-blue-200 hover:bg-white transition-all shadow-2xs"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100/80">
                    <StatIcon icon={stat.icon} />
                  </div>
                  <p className="mt-3 text-xl sm:text-2xl font-extrabold text-[#0B213F] leading-none">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Navigation Button to Dedicated /hierarki Page */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/hierarki"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#0B213F] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-blue-600 transition-all duration-200"
              >
                <Network
                  className="h-4 w-4 text-blue-300 group-hover:text-white transition-colors"
                  aria-hidden="true"
                />
                <span>Lihat Seluruh Hierarki Jabatan</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <span className="text-xs font-medium text-slate-500">
                Dewan Pembina • BPH • Humas & Sie • 7 Sekbid
              </span>
            </div>
          </Reveal>

          {/* Right Column: Polaroid-Styled Photo Frame with Handwritten/Editorial Note */}
          <Reveal delayMs={140} className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-lg pt-3">
              {/* Subtle Decorative Polaroid Top Tape */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-1/2 -translate-x-1/2 z-10 h-6 w-28 -rotate-2 rounded-xs bg-amber-100/80 border border-amber-200/70 shadow-2xs backdrop-blur-xs"
              />

              {/* Polaroid White Paper Card */}
              <figure className="group relative rounded-md border border-slate-200/90 bg-white p-3.5 sm:p-4 pb-6 sm:pb-7 shadow-[0_24px_54px_-14px_rgba(11,33,63,0.2)] sm:rotate-[1.25deg] hover:rotate-0 transition-transform duration-500">
                {/* Inner Photo Area */}
                <div className="overflow-hidden rounded-xs border border-slate-200/80 bg-slate-100">
                  <img
                    src={about.photo}
                    alt={about.photoAlt}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-cover aspect-[3/2] transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Classic Polaroid Bottom Caption & Note Margin */}
                <figcaption className="mt-4 px-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm sm:text-base font-extrabold text-[#0B213F] tracking-tight">
                      {about.polaroidCaption}
                    </p>
                    <span className="rounded-full bg-blue-50 border border-blue-200/80 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                      {brand.period}
                    </span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm italic text-slate-600 leading-relaxed border-l-2 border-blue-500/60 pl-3">
                    {about.polaroidNote}
                  </p>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
