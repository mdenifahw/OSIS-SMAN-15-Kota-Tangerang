import { Award, Users, CalendarCheck } from "lucide-react";
import { siteConfig, type StatItem } from "@/data/siteConfig";

function StatIcon({ icon }: { icon: StatItem["icon"] }) {
  switch (icon) {
    case "award":
      return <Award className="h-5 w-5 text-blue-600" aria-hidden="true" />;
    case "users":
      return <Users className="h-5 w-5 text-blue-600" aria-hidden="true" />;
    case "calendar":
      return <CalendarCheck className="h-5 w-5 text-blue-600" aria-hidden="true" />;
  }
}

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <section id="tentang" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Text & Stats */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
              {about.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B213F] leading-snug">
              {about.titleLine1}
              <br />
              {about.titleLine2}
            </h2>
            <div className="mt-3 h-0.5 w-12 bg-blue-600 rounded-full" />

            <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {about.description}
            </p>

            {/* 3-Column Stats Row */}
            <div className="mt-8 grid grid-cols-3 gap-4 sm:gap-6 pt-2">
              {about.stats.map((stat) => (
                <div key={stat.id} className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50">
                    <StatIcon icon={stat.icon} />
                  </div>
                  <div>
                    <p className="text-lg sm:text-xl font-extrabold text-[#0B213F] leading-none">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Official BPH OSIS Photo */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-lg">
              <img
                src={about.photo}
                alt={about.photoAlt}
                width={1200}
                height={800}
                className="w-full h-auto object-cover aspect-[3/2]"
              />
              <div className="bg-[#0B213F]/90 px-4 py-2.5 text-xs font-medium text-slate-100 flex items-center justify-between">
                <span>{about.photoAlt}</span>
                <span className="text-blue-300 font-semibold">{siteConfig.brand.period}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
