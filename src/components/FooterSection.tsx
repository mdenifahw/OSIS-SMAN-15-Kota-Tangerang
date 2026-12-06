"use client";

import { useRef, useState } from "react";
import { MapPin, Phone, Mail, Globe, Send, X, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function FooterSection() {
  const { contact, navLinks, sekbid, copyright } = siteConfig;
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

  return (
    <footer id="kontak" className="bg-[#0B213F] text-slate-300 pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Get in Touch / CTA */}
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
              {contact.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-white">
              {contact.title}
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {contact.description}
            </p>
            <button
              type="button"
              onClick={openModal}
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {contact.ctaLabel}
            </button>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">Tautan Cepat</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Bidang OSIS */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">Bidang OSIS</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {sekbid.items.map((item) => (
                <li key={item.id}>
                  <a
                    href="#sekbid"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">Informasi Kontak</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-blue-400 mt-0.5" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{contact.website}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Socials */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{copyright}</p>

          <div className="flex items-center gap-4">
            <a
              href={contact.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href={contact.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              TikTok
            </a>
            <a
              href={contact.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              YouTube
            </a>
            <a
              href={contact.socials.email}
              className="hover:text-white transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>

      {/* Native Accessible Aspirasi Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="aspirasi-dialog-title"
        className="m-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl backdrop:bg-slate-950/60"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 id="aspirasi-dialog-title" className="text-lg font-bold text-[#0B213F]">
            Kirim Aspirasi & Pesan
          </h3>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Tutup dialog"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
            <p className="mt-3 text-base font-bold text-[#0B213F]">
              Terima kasih atas aspirasinya!
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Pesanmu telah dicatat. Untuk respons cepat, kamu juga bisa menghubungi Humas OSIS di{" "}
              <span className="font-semibold text-blue-600">{contact.email}</span>.
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-6 rounded-md bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Tutup
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="aspirasi-nama" className="block text-xs font-semibold text-slate-700">
                Nama / Kelas
              </label>
              <input
                id="aspirasi-nama"
                type="text"
                required
                placeholder="Contoh: Budi - XI IPA 2"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="aspirasi-topik" className="block text-xs font-semibold text-slate-700">
                Topik
              </label>
              <select
                id="aspirasi-topik"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              >
                <option value="aspirasi">Aspirasi Kegiatan Siswa</option>
                <option value="kerjasama">Kerja Sama / Sponsorship</option>
                <option value="pertanyaan">Pertanyaan Umum</option>
              </select>
            </div>

            <div>
              <label htmlFor="aspirasi-pesan" className="block text-xs font-semibold text-slate-700">
                Pesan
              </label>
              <textarea
                id="aspirasi-pesan"
                rows={4}
                required
                placeholder="Tuliskan saran, ide kegiatan, atau pesanmu di sini..."
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-md bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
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
