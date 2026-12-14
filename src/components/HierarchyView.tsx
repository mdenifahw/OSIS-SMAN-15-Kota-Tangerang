"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, UserCheck, Network } from "lucide-react";
import {
  siteConfig,
  type OrgDivisionGroup,
  type OrgRoleItem,
} from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";

type FilterKey = "all" | OrgDivisionGroup["category"];

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Seluruh Struktur" },
  { key: "pembina", label: "Dewan Pembina" },
  { key: "bph", label: "BPH Inti" },
  { key: "koordinator", label: "Humas & Sie" },
  { key: "sekbid", label: "Seksi Bidang" },
];

interface PolaroidCardProps {
  item: OrgRoleItem;
  isCenterLeader?: boolean;
  className?: string;
}

function PolaroidRoleCard({
  item,
  isCenterLeader = false,
  className = "",
}: PolaroidCardProps) {
  const [imgError, setImgError] = useState(false);
  const hasPhoto = Boolean(item.photo && item.photo.trim() !== "") && !imgError;

  return (
    <article
      className={`group relative flex flex-col rounded-md bg-white p-3.5 pb-5 transition-all duration-300 ${
        isCenterLeader
          ? "border-2 border-blue-500/40 ring-4 ring-blue-600/10 shadow-[0_22px_48px_-12px_rgba(37,99,235,0.22)] md:-translate-y-3"
          : "border border-slate-200/95 shadow-[0_14px_34px_-10px_rgba(11,33,63,0.12)] hover:border-blue-300 hover:shadow-[0_20px_42px_-12px_rgba(11,33,63,0.18)]"
      } hover:-translate-y-1 ${className}`}
    >
      {/* Subtle Top Polaroid Tape Strip */}
      <div
        aria-hidden="true"
        className={`absolute -top-2.5 left-1/2 -translate-x-1/2 z-10 h-4 w-16 rounded-2xs border backdrop-blur-xs ${
          isCenterLeader
            ? "bg-blue-100/85 border-blue-200/80"
            : "bg-amber-100/75 border-amber-200/65"
        }`}
      />

      {/* Polaroid Photo Window (Cleanly Empty when photo is "") */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden rounded-xs ${
          hasPhoto
            ? "border border-slate-200/80 bg-gradient-to-b from-slate-100 via-blue-50/40 to-slate-200/75 flex items-end justify-center pt-3 px-3"
            : "border border-dashed border-slate-200 bg-slate-50/80"
        }`}
      >
        {hasPhoto && (
          <img
            src={item.photo}
            alt={item.role}
            loading="lazy"
            onError={() => setImgError(true)}
            className="max-h-full w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-105 drop-shadow-md"
          />
        )}
      </div>

      {/* Polaroid Bottom Caption & Role Information (No code numbers displayed) */}
      <div className="mt-4 flex flex-1 flex-col px-1">
        {isCenterLeader && (
          <span className="mb-1 inline-flex self-start rounded-md bg-blue-50 border border-blue-200/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
            Pimpinan Utama
          </span>
        )}

        <h3 className="text-base sm:text-lg font-extrabold text-[#0B213F] group-hover:text-blue-700 transition-colors leading-snug">
          {item.role}
        </h3>

        {/* Holder Name (Only shown when filled in siteConfig.ts) */}
        {item.holder && item.holder.trim() !== "" && (
          <div className="mt-1.5 inline-flex items-center gap-1.5 self-start rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800">
            <UserCheck className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            <span>{item.holder}</span>
          </div>
        )}

        {/* Optional Polaroid Note */}
        {item.note && item.note.trim() !== "" && (
          <p className="mt-2 text-xs italic text-slate-500">“{item.note}”</p>
        )}

        {/* Role Summary & Duties */}
        <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {item.summary}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
          {item.duties.map((duty, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-blue-600 mt-0.5"
                aria-hidden="true"
              />
              <span className="leading-relaxed">{duty}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/**
 * Renders 3 roles with:
 * - Role #1 (index 0) in the CENTER (md:order-2)
 * - Role #2 (index 1) on the RIGHT (md:order-3)
 * - Role #3 (index 2) on the LEFT  (md:order-1)
 */
function PodiumThreeRow({
  roles,
  highlightFirst = true,
}: {
  roles: OrgRoleItem[];
  highlightFirst?: boolean;
}) {
  if (roles.length !== 3) return null;
  const [first, second, third] = roles;

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch pt-3">
      {/* #1 -> Mobile first, Desktop CENTER */}
      <PolaroidRoleCard
        item={first}
        isCenterLeader={highlightFirst}
        className="order-1 md:order-2"
      />
      {/* #2 -> Mobile second, Desktop RIGHT */}
      <PolaroidRoleCard item={second} className="order-2 md:order-3" />
      {/* #3 -> Mobile third, Desktop LEFT */}
      <PolaroidRoleCard item={third} className="order-3 md:order-1" />
    </div>
  );
}

export function HierarchyView() {
  const { about, brand } = siteConfig;
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const hierarchySectionRef = useRef<HTMLElement>(null);

  const filteredDivisions =
    activeFilter === "all"
      ? about.divisions
      : about.divisions.filter((d) => d.category === activeFilter);

  const handleSelectCategory = (key: FilterKey) => {
    setActiveFilter(key);

    // Wait one animation frame for DOM update, then smoothly scroll to the selected hierarchy
    requestAnimationFrame(() => {
      hierarchySectionRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });
  };

  return (
    <div className="bg-slate-50/70 min-h-screen">
      {/* Executive Dark Navy Page Banner */}
      <section className="relative overflow-hidden bg-[#061326] text-white py-14 sm:py-20 border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-[#0B213F]/60"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#tentang"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-blue-100 backdrop-blur-md hover:bg-white/20 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Halaman Utama</span>
          </Link>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1">
              <Network className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-200">
                BAGAN HIERARKI RESMI • {brand.period}
              </span>
            </div>

            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {about.hierarchyTitle}
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-slate-300 leading-relaxed">
              {about.hierarchySubtitle}
            </p>
          </div>

          {/* Category Filter & Auto-Scroll Navigation Pills */}
          <div
            role="tablist"
            aria-label="Navigasi bagian hierarki organisasi"
            className="mt-8 flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(tab.key)}
                  className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-950/40"
                      : "bg-white/10 text-slate-200 border border-white/15 hover:bg-white/20"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Organizational Hierarchy Tree */}
      <section
        id="daftar-hierarki"
        ref={hierarchySectionRef}
        className="relative scroll-mt-20 py-14 sm:py-20 bg-corporate-grid"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {filteredDivisions.map((division, dIdx) => (
              <div key={division.id} id={division.id} className="scroll-mt-24">
                {/* Vertical Organizational Connector Spine between Divisions */}
                {dIdx > 0 && (
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-6 flex flex-col items-center"
                  >
                    <div className="h-10 w-0.5 bg-gradient-to-b from-blue-400 to-[#0B213F]" />
                    <div className="h-2.5 w-2.5 rounded-full bg-[#0B213F] ring-4 ring-blue-100" />
                  </div>
                )}

                <Reveal className="rounded-3xl border border-slate-200/90 bg-white/90 backdrop-blur-xs p-5 sm:p-8 lg:p-10 shadow-sm">
                  {/* Centered Division Header */}
                  <div className="text-center max-w-2xl mx-auto">
                    <span className="inline-flex items-center rounded-full bg-[#0B213F] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-blue-200 shadow-2xs">
                      {division.bagianLabel}
                    </span>

                    <h2 className="mt-3 text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0B213F]">
                      {division.title}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                      {division.subtitle}
                    </p>
                  </div>

                  {/* Layout 1: Podium 3 (No.1 Center, No.2 Right, No.3 Left) */}
                  {division.layout === "podium-3" && (
                    <PodiumThreeRow roles={division.roles} highlightFirst />
                  )}

                  {/* Layout 2: Equal 2 (Setara Sejajar) */}
                  {division.layout === "equal-2" && (
                    <div className="mt-8 mx-auto max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
                      {division.roles.map((role) => (
                        <PolaroidRoleCard key={role.code} item={role} />
                      ))}
                    </div>
                  )}

                  {/* Layout 3: Humas 1 + 3 (Koor Humas Center Top, followed by Koor 3 Left, Koor 1 Center, Koor 2 Right) */}
                  {division.layout === "humas-1-3" && division.roles.length === 4 && (
                    <div className="mt-8">
                      <div className="mx-auto max-w-sm pt-2">
                        <PolaroidRoleCard
                          item={division.roles[0]}
                          isCenterLeader
                        />
                      </div>

                      <div
                        aria-hidden="true"
                        className="mx-auto my-4 h-7 w-0.5 bg-blue-300"
                      />

                      <PodiumThreeRow
                        roles={division.roles.slice(1)}
                        highlightFirst={false}
                      />
                    </div>
                  )}

                  {/* Layout 4: Seksi Bidang 1 - 7 (Balanced Centered Polaroid Grid) */}
                  {division.layout === "sekbid-grid" && (
                    <div className="mt-8 flex flex-wrap justify-center gap-6 lg:gap-7">
                      {division.roles.map((role) => (
                        <div
                          key={role.code}
                          className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-19px)] flex"
                        >
                          <PolaroidRoleCard item={role} className="w-full" />
                        </div>
                      ))}
                    </div>
                  )}
                </Reveal>
              </div>
            ))}
          </div>

          {/* Bottom Back Button */}
          <div className="mt-14 text-center">
            <Link
              href="/#tentang"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B213F] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-blue-600 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Beranda OSIS SMAN 15</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
