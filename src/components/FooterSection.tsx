"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Send,
  X,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function FooterSection() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const { brand, contact, navLinks, about, copyright } = siteConfig;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);

  const openModal = () => {
    setSubmitted(false);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resolveHref = (href: string) => {
    if (!href.startsWith("#")) return href;
    if (isHome || href === "#kontak") return href;
    return `/${href}`;
  };

  return (
    <footer id="kontak" className="bg-[#061326] text-slate-300 pt-18 pb-10 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Col 1: Brand + Collaboration CTA */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={brand.logo}
                alt={brand.logoAlt}
                width={38}
                height={45}
                loading="lazy"
                className="h-11 w-auto object-contain"
              />
              <div>
                <p className="text-base font-extrabold text-white leading-tight">
                  {brand.fullName}
                </p>
                <p className="text-xs font-semibold text-blue-400">
                  {brand.period}
                </p>
              </div>
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-blue-400">
              {contact.eyebrow}
            </p>
            <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-white">
              {contact.title}
            </h2>
            <p className="mt-2.5 text-sm text-slate-300/90 leading-relaxed">
              {contact.description}
            </p>

            <button
              type="button"
              onClick={openModal}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 hover:bg-blue-500 transition-all"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{contact.ctaLabel}</span>
            </button>
          </div>

          {/* Col 2: Updated Quick Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={resolveHref(link.href)}
                    className="text-slate-300 hover:text-blue-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Links to Hierarchy Page (/hierarki) */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Hierarki Organisasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {about.divisions.slice(0, 6).map((div) => (
                <li key={div.id}>
                  <Link
                    href={`/hierarki#${div.id}`}
                    className="text-slate-300 hover:text-blue-300 transition-colors"
                  >
                    {div.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/hierarki#seksi-bidang"
                  className="text-blue-300 font-semibold hover:text-white transition-colors"
                >
                  Seksi Bidang (Sekbid 1 – 7)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Informasi Kontak
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 shrink-0 text-blue-400 mt-0.5"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{contact.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{contact.website}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Official Social Channels */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{copyright}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={contact.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
            >
              <span>Instagram</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            </a>
            <a
              href={contact.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
            >
              <span>TikTok</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            </a>
            <a
              href={contact.socials.email}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
            >
              <span>Email Resmi</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Native Accessible Aspirasi Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="aspirasi-dialog-title"
        className="m-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl backdrop:bg-slate-950/65"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2.5">
            <img
              src={brand.logo}
              alt=""
              width={28}
              height={32}
              className="h-7 w-auto object-contain"
            />
            <h3 id="aspirasi-dialog-title" className="text-lg font-extrabold text-[#0B213F]">
              Kirim Aspirasi & Pesan
            </h3>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Tutup dialog"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2
              className="mx-auto h-12 w-12 text-emerald-600"
              aria-hidden="true"
            />
            <p className="mt-3 text-base font-extrabold text-[#0B213F]">
              Terima kasih atas aspirasinya!
            </p>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              Pesanmu telah dicatat. Untuk komunikasi langsung, kamu juga dapat menghubungi Humas OSIS melalui{" "}
              <a
                href={`mailto:${contact.email}`}
                className="font-semibold text-blue-600 hover:underline"
              >
                {contact.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-6 rounded-xl bg-[#0B213F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition-colors"
            >
              Tutup
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="aspirasi-nama"
                className="block text-xs font-semibold text-slate-700"
              >
                Nama / Kelas (atau Instansi)
              </label>
              <input
                id="aspirasi-nama"
                type="text"
                required
                placeholder="Contoh: Budi Santoso - XI.2"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="aspirasi-topik"
                className="block text-xs font-semibold text-slate-700"
              >
                Kategori Pesan
              </label>
              <select
                id="aspirasi-topik"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              >
                <option value="aspirasi">Aspirasi Kegiatan Siswa</option>
                <option value="kerjasama">Kerja Sama / Undangan Antar-Sekolah</option>
                <option value="pertanyaan">Pertanyaan Umum</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="aspirasi-pesan"
                className="block text-xs font-semibold text-slate-700"
              >
                Isi Pesan / Aspirasi
              </label>
              <textarea
                id="aspirasi-pesan"
                rows={4}
                required
                placeholder="Tuliskan saran, ide kegiatan, atau pesanmu di sini..."
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
              >
                Kirim Pesan
              </button>
            </div>
          </form>
        )}
      </dialog>
    </footer>
  );
}
