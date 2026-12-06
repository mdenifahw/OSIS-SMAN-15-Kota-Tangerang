/**
 * KONFIGURASI UTAMA WEBSITE OSIS SMAN 15 KOTA TANGERANG
 * ----------------------------------------------------
 * Silakan ubah seluruh data di file ini (kontak, alamat, media sosial,
 * daftar pengurus, program kerja, dan testimoni) sesuai data resmi terbaru.
 */

export interface StatItem {
  id: string;
  value: string;
  label: string;
  icon: "award" | "users" | "calendar";
}

export interface SekbidItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: "heart" | "shield" | "palette" | "cpu";
}

export interface ProgramItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export const siteConfig = {
  // Identitas Organisasi
  brand: {
    shortName: "OSIS SMAN 15",
    subName: "Kota Tangerang",
    fullName: "OSIS SMAN 15 Kota Tangerang",
    period: "Periode 2025/2026", // [ISI / SESUAIKAN PERIODE]
    tagline: "Berprestasi, Berkarakter, dan Berdaya Saing",
  },

  // Navigasi Header
  navLinks: [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang Kami", href: "#tentang" },
    { label: "Bidang & Seksi", href: "#sekbid" },
    { label: "Program Kerja", href: "#program" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "Kontak", href: "#kontak" },
  ],
  headerCta: {
    label: "Aspirasi Siswa",
    href: "#kontak",
  },

  // Section 1: Hero Banner
  hero: {
    eyebrow: "PORTAL RESMI OSIS SMAN 15 KOTA TANGERANG",
    titleLine1: "Membangun Generasi",
    titleLine2: "Berprestasi & Berkarakter",
    description:
      "Wadah aspirasi, kreativitas, dan kepemimpinan siswa SMA Negeri 15 Kota Tangerang untuk mewujudkan lingkungan sekolah yang aktif, inspiratif, dan inovatif.",
    primaryCta: {
      label: "Program Kerja",
      href: "#program",
    },
    secondaryCta: {
      label: "Hubungi Kami",
      href: "#kontak",
    },
    backgroundImage: "/images/hero-bg.jpg",
  },

  // Section 2: Tentang Kami (About Us)
  about: {
    eyebrow: "TENTANG KAMI",
    titleLine1: "Wadah Kreativitas &",
    titleLine2: "Kepemimpinan Siswa",
    description:
      "Pengurus OSIS SMAN 15 Kota Tangerang berkomitmen menjembatani aspirasi siswa dengan pihak sekolah, mengembangkan bakat minat melalui berbagai seksi bidang, serta menghadirkan kegiatan positif yang berdampak nyata.",
    photo: "/images/BPH_OSIS.jpeg",
    photoAlt: "Pengurus BPH OSIS SMA Negeri 15 Kota Tangerang",
    stats: [
      {
        id: "sekbid",
        value: "10",
        label: "Sekbid Aktif",
        icon: "award",
      },
      {
        id: "pengurus",
        value: "40+", // [ISI JUMLAH PENGURUS RESMI]
        label: "Pengurus OSIS",
        icon: "users",
      },
      {
        id: "program",
        value: "25+", // [ISI JUMLAH PROGRAM KERJA]
        label: "Program Kerja",
        icon: "calendar",
      },
    ] satisfies StatItem[],
  },

  // Section 3: Bidang & Seksi (Services / Pillars)
  sekbid: {
    eyebrow: "BIDANG & SEKSI",
    title: "Fokus Program & Divisi Kami",
    items: [
      {
        id: "keimanan",
        title: "Keimanan & Karakter",
        subtitle: "Sekbid 1 & 2",
        description:
          "Membina ketakwaan terhadap Tuhan Yang Maha Esa, akhlak mulia, serta kepedulian sosial di lingkungan sekolah.",
        icon: "heart",
      },
      {
        id: "kepemimpinan",
        title: "Kepemimpinan & Prestasi",
        subtitle: "Sekbid 3, 4 & 5",
        description:
          "Menguatkan jiwa nasionalisme, kedisiplinan, kepemimpinan organisasi, serta prestasi akademik dan non-akademik.",
        icon: "shield",
      },
      {
        id: "kreativitas",
        title: "Seni, Olahraga & Wirausaha",
        subtitle: "Sekbid 6, 7 & 8",
        description:
          "Mengembangkan kreativitas seni budaya, kebugaran jasmani, serta jiwa kewirausahaan siswa yang mandiri.",
        icon: "palette",
      },
      {
        id: "teknologi",
        title: "Teknologi & Komunikasi",
        subtitle: "Sekbid 9 & 10",
        description:
          "Mengelola media informasi digital, publikasi dokumentasi kegiatan, literasi, serta kemampuan berbahasa.",
        icon: "cpu",
      },
    ] satisfies SekbidItem[],
  },

  // Section 4: Program Kerja Terbaru (Recent Projects)
  programs: {
    eyebrow: "PROGRAM KERJA",
    title: "Kegiatan & Program Unggulan",
    items: [
      {
        id: "mpls",
        title: "MPLS SMAN 15 Tangerang",
        category: "Masa Pengenalan Lingkungan Sekolah",
        image: "/images/prog-mpls.jpg",
        description:
          "Penyambutan peserta didik baru untuk mengenal budaya sekolah, tata tertib, serta ekstrakurikuler SMAN 15.",
      },
      {
        id: "ldks",
        title: "LDKS Pengurus OSIS",
        category: "Latihan Dasar Kepemimpinan Siswa",
        image: "/images/prog-ldks.jpg",
        description:
          "Pembekalan manajemen organisasi, komunikasi efektif, dan kerja sama tim bagi calon pengurus OSIS & MPK.",
      },
      {
        id: "pensi",
        title: "Pentas Seni & Classmeeting",
        category: "Kreativitas, Olahraga & Bakat Siswa",
        image: "/images/prog-pensi.jpg",
        description:
          "Ajang unjuk bakat seni, musik, dan kompetisi olahraga antarkelas untuk mempererat solidaritas siswa.",
      },
    ] satisfies ProgramItem[],
  },

  // Section 5: Testimoni & Aspirasi (Testimonials)
  testimonials: {
    eyebrow: "TESTIMONI",
    title: "Kata Mereka Tentang OSIS",
    items: [
      {
        id: "t1",
        quote:
          "OSIS SMAN 15 Kota Tangerang terus menunjukkan dedikasi tinggi dalam menggerakkan kegiatan positif siswa, menjaga kedisiplinan, dan membawa nama baik sekolah.",
        name: "Pembina OSIS", // [ISI NAMA PEMBINA / KEPALA SEKOLAH]
        role: "SMA Negeri 15 Kota Tangerang",
        initials: "PO",
      },
      {
        id: "t2",
        quote:
          "Kami berkomitmen menjadikan OSIS sebagai ruang kolaborasi yang terbuka bagi seluruh siswa untuk berkarya, berprestasi, dan menyalurkan aspirasi.",
        name: "Ketua OSIS", // [ISI NAMA KETUA OSIS]
        role: "BPH OSIS SMAN 15 Kota Tangerang",
        initials: "KO",
      },
      {
        id: "t3",
        quote:
          "Program kerja seperti Classmeeting dan Pentas Seni selalu dinantikan karena seru, tertib, dan memberi ruang bagi bakat teman-teman di sekolah.",
        name: "Perwakilan Siswa", // [ISI NAMA PERWAKILAN SISWA]
        role: "Siswa SMAN 15 Kota Tangerang",
        initials: "PS",
      },
    ] satisfies TestimonialItem[],
  },

  // Section 6: Footer & Kontak (Isi sesuai data resmi nanti)
  contact: {
    eyebrow: "HUBUNGI KAMI",
    title: "Mari Berkolaborasi",
    description:
      "Punya saran, aspirasi kegiatan, atau undangan kerja sama antar-sekolah? Tim OSIS SMAN 15 Kota Tangerang siap mendengarkan.",
    ctaLabel: "Kirim Aspirasi",
    // [SILAKAN ISI DATA KONTAK RESMI DI BAWAH INI]
    address: "Jl. Villa Tangerang Regency, Periuk, Kota Tangerang, Banten",
    phone: "+62 8xx-xxxx-xxxx (Isi Nomor Humas)",
    email: "osis@sman15tangerang.sch.id",
    website: "@osissman15tng",
    socials: {
      instagram: "https://instagram.com/", // [ISI LINK INSTAGRAM]
      tiktok: "https://tiktok.com/", // [ISI LINK TIKTOK]
      youtube: "https://youtube.com/", // [ISI LINK YOUTUBE]
      email: "mailto:osis@sman15tangerang.sch.id", // [ISI EMAIL RESMI]
    },
  },
  copyright: "© 2026 OSIS SMAN 15 Kota Tangerang. Hak Cipta Dilindungi.",
} as const;
