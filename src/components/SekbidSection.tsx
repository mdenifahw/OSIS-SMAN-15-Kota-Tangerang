import { HeartHandshake, ShieldCheck, Palette, Cpu } from "lucide-react";
import { siteConfig, type SekbidItem } from "@/data/siteConfig";

function SekbidIcon({ icon }: { icon: SekbidItem["icon"] }) {
  switch (icon) {
    case "heart":
      return <HeartHandshake className="h-7 w-7 text-blue-600" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-7 w-7 text-blue-600" aria-hidden="true" />;
    case "palette":
      return <Palette className="h-7 w-7 text-blue-600" aria-hidden="true" />;
    case "cpu":
      return <Cpu className="h-7 w-7 text-blue-600" aria-hidden="true" />;
  }
}

export function SekbidSection() {
  const { sekbid } = siteConfig;

  return (
    <section id="sekbid" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
            {sekbid.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B213F]">
            {sekbid.title}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sekbid.items.map((item) => (
            <article
              key={item.id}
              className="group rounded-xl border border-slate-200/80 bg-white p-6 text-center shadow-xs hover:shadow-md hover:border-blue-200 transition-all"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 group-hover:bg-blue-100 transition-colors">
                <SekbidIcon icon={item.icon} />
              </div>

              <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-blue-600">
                {item.subtitle}
              </p>
              <h3 className="mt-1 text-base font-bold text-[#0B213F]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
