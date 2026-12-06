import { siteConfig } from "@/data/siteConfig";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#0B213F] text-white"
    >
      {/* Background Image (LCP candidate with fetchPriority="high") */}
      <img
        src={hero.backgroundImage}
        alt="Gedung SMA Negeri 15 Kota Tangerang"
        fetchPriority="high"
        width={1600}
        height={900}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />

      {/* Deep Navy Gradient Overlay for WCAG Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B213F]/95 via-[#0B213F]/80 to-[#0B213F]/45"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-blue-300">
            {hero.eyebrow}
          </p>

          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            {hero.titleLine1}
            <br />
            {hero.titleLine2}
          </h1>

          <p className="mt-5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-md border border-white/60 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/15 transition-colors"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
