# Website Profil OSIS SMAN 15 Kota Tangerang

Website profil resmi **OSIS SMA Negeri 15 Kota Tangerang** yang dibangun sebagai portal informasi, dokumentasi program kerja, pengenalan seksi bidang (Sekbid), serta wadah aspirasi siswa. Dirancang dengan tampilan modern, responsif (desktop & mobile), dan siap di-deploy ke **Vercel**.

---

## ✨ Fitur & Struktur Halaman

Website ini terdiri dari 6 bagian utama yang responsif:

1. **Header & Navigasi** — Navbar sticky dengan logo organisasi, tautan navigasi cepat, tombol CTA *Aspirasi Siswa*, serta menu drawer untuk perangkat mobile.
2. **Hero Banner** — Bagian pembuka dengan latar belakang bertema navy elegan, headline utama, deskripsi singkat visi OSIS, serta tombol menuju *Program Kerja* dan *Hubungi Kami*.
3. **Tentang Kami** — Deskripsi peran OSIS SMAN 15 Kota Tangerang, statistik ringkas (*Sekbid Aktif*, *Pengurus OSIS*, *Program Kerja*), dan foto resmi pengurus BPH OSIS.
4. **Bidang & Seksi (Sekbid)** — Ringkasan 4 pilar divisi kerja yang mencakup Sekbid 1–10 OSIS.
5. **Program Kerja Unggulan** — Menampilkan kegiatan utama (*MPLS*, *LDKS*, *Pentas Seni & Classmeeting*) dalam format grid di desktop dan carousel *scroll-snap* di mobile.
6. **Testimoni & Footer Kontak** — Carousel testimoni interaktif, informasi kontak resmi, tautan media sosial, serta modal form **Kirim Aspirasi**.

---

## 🛠️ Teknologi yang Digunakan

- **[Next.js 16](https://nextjs.org/)** (App Router & Static Generation)
- **[TypeScript](https://www.typescriptlang.org/)**
- **[Tailwind CSS v4](https://tailwindcss.com/)**
- **[Lucide React](https://lucide.dev/)** (Ikon antarmuka)

---

## 🚀 Cara Menjalankan Secara Lokal

Pastikan sudah terpasang **Node.js** (disarankan versi 20+).

```bash
# 1. Install dependencies
npm install

# 2. Jalankan server development
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser untuk melihat hasilnya.

Untuk membuat build produksi:

```bash
npm run build
npm run start
```

---

## ✏️ Mengubah Konten & Informasi Kontak

Seluruh teks, angka statistik, daftar program kerja, testimoni, alamat sekolah, nomor kontak, email, dan tautan media sosial tersimpan di satu file terpusat:

```text
src/data/siteConfig.ts
```

Ubah isi `siteConfig.ts` sesuai data resmi terbaru, lalu simpan dan lakukan `git push` untuk memperbarui website.

---

## ☁️ Deploy ke Vercel

1. Push repository ini ke GitHub.
2. Buka [vercel.com/new](https://vercel.com/new) dan pilih repository ini.
3. Klik **Deploy** (Next.js terdeteksi otomatis tanpa konfigurasi tambahan).

---

## 📁 Struktur Folder Utama

```text
├── public/images/          # Aset gambar (foto BPH OSIS, hero, program kerja)
├── src/
│   ├── app/
│   │   ├── globals.css     # Konfigurasi Tailwind & utilitas CSS
│   │   ├── layout.tsx      # Root layout, font, dan metadata SEO
│   │   └── page.tsx        # Halaman utama website
│   ├── components/         # Komponen setiap section (Navbar, Hero, About, dll.)
│   └── data/
│       └── siteConfig.ts   # Konfigurasi konten & kontak website
└── package.json
```
