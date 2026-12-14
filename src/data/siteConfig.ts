/**
 * KONFIGURASI UTAMA WEBSITE OSIS SMAN 15 KOTA TANGERANG
 * ----------------------------------------------------
 * Silakan ubah seluruh data di file ini (kontak, alamat, media sosial,
 * struktur hierarki pengurus, dan foto sambutan/testimoni) sesuai data resmi terbaru.
 */

export interface StatItem {
  id: string;
  value: string;
  label: string;
  icon: "award" | "users" | "shield";
}

export interface HeroSlideItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface OrgRoleItem {
  code: string;
  role: string;
  holder?: string; // Opsional: Isi nama pejabat/pengurus di sini
  photo?: string;  // Opsional: Path foto di public/images (kosongkan "" jika belum ada foto)
  note?: string;   // Opsional: Catatan singkat di bawah bingkai Polaroid
  summary: string;
  duties: string[];
}

export interface OrgDivisionGroup {
  id: string;
  bagianLabel: string;
  groupCode: string;
  title: string;
  subtitle: string;
  category: "pembina" | "bph" | "koordinator" | "sekbid";
  /**
   * Tata letak kartu pada divisi:
   * - "podium-3"     : No. 1 di Tengah, No. 2 di Kanan, No. 3 di Kiri
   * - "equal-2"      : 2 kartu sejajar setara
   * - "humas-1-3"    : 4.1 di Tengah Atas, diikuti (4.4 Kiri, 4.2 Tengah, 4.3 Kanan)
   * - "sekbid-grid"  : Grid seimbang untuk 7 Seksi Bidang
   */
  layout: "podium-3" | "equal-2" | "humas-1-3" | "sekbid-grid";
  roles: OrgRoleItem[];
}

export interface ProgramItem {
  id: string;
  title: string;
  category: string;
  schedule: string;
  image: string;
  description: string;
  highlights: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  photo?: string; // Isi path foto pemberi sambutan/pendapat (contoh: "/images/pembina.jpg")
}

export const siteConfig = {
  // Identitas Organisasi & Logo
  brand: {
    logo: "/images/logo-osis.png",
    logoAlt: "Logo Resmi OSIS SMA Negeri 15 Kota Tangerang",
    shortName: "OSIS SMAN 15",
    subName: "Kota Tangerang",
    fullName: "OSIS SMAN 15 Kota Tangerang",
    period: "Periode 2026/2027",
    tagline: "Berprestasi, Berkarakter, dan Berdaya Saing",
  },

  // Navigasi Header
  navLinks: [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang Kami", href: "#tentang" },
    { label: "Program Kerja", href: "#program" },
    { label: "Hierarki", href: "/hierarki" },
    { label: "Sambutan", href: "#testimoni" },
    { label: "Kontak", href: "#kontak" },
  ],
  headerCta: {
    label: "Aspirasi Siswa",
    href: "#kontak",
  },

  // Section 1: Beranda (Hero Banner dengan Background Slider 1.1 s/d 1.7 setiap 4 detik)
  hero: {
    eyebrow: "PORTAL RESMI OSIS SMAN 15 KOTA TANGERANG",
    titleLine1: "Membangun Generasi",
    titleLine2: "Berprestasi & Berkarakter",
    description:
      "Wadah aspirasi, inovasi, dan kepemimpinan siswa SMA Negeri 15 Kota Tangerang dalam menghadirkan tata kelola organisasi yang profesional, kolaboratif, dan berdampak nyata.",
    primaryCta: {
      label: "Jelajahi Program Kerja",
      href: "#program",
    },
    secondaryCta: {
      label: "Struktur Organisasi",
      href: "/hierarki",
    },
    slideIntervalMs: 4000, // Bergeser otomatis setiap 4 detik
    slides: [
      {
        id: "1.1",
        src: "/images/slides/1.1.jpg",
        alt: "Foto Bersama Pengurus OSIS dan Pembina SMAN 15 Kota Tangerang",
        caption: "Sinergi Pengurus & Pembina OSIS SMAN 15 Kota Tangerang",
      },
      {
        id: "1.2",
        src: "/images/slides/1.2.jpg",
        alt: "Jajaran Badan Pengurus Harian OSIS SMAN 15 Kota Tangerang",
        caption: "Dedikasi Badan Pengurus Harian dalam Kepemimpinan Siswa",
      },
      {
        id: "1.3",
        src: "/images/slides/1.3.jpg",
        alt: "Kegiatan Simposium Reaktualisasi Semangat Pemuda",
        caption: "Simposium & Forum Pengembangan Wawasan Kepemudaan",
      },
      {
        id: "1.4",
        src: "/images/slides/1.4.jpg",
        alt: "Formasi Pengurus OSIS SMA Negeri 15 Kota Tangerang",
        caption: "Solidaritas & Tata Kelola Organisasi yang Terstruktur",
      },
      {
        id: "1.5",
        src: "/images/slides/1.5.jpg",
        alt: "Peringatan Dirgahayu Republik Indonesia di SMAN 15 Kota Tangerang",
        caption: "Semarak Peringatan Hari Kemerdekaan Republik Indonesia",
      },
      {
        id: "1.6",
        src: "/images/slides/1.6.jpg",
        alt: "Kebersamaan Panitia Kegiatan OSIS SMAN 15 Kota Tangerang",
        caption: "Kolaborasi Panitia dalam Menyukseskan Agenda Sekolah",
      },
      {
        id: "1.7",
        src: "/images/slides/1.7.jpg",
        alt: "Apresiasi Seni dan Kegiatan Ekstrakurikuler SMAN 15 Kota Tangerang",
        caption: "Ruang Ekspresi, Kreativitas, dan Apresiasi Karya Siswa",
      },
    ] satisfies HeroSlideItem[],
  },

  // Section 2: Tentang Kami (dengan Bingkai Polaroid) & Data Halaman Hierarki (/hierarki)
  about: {
    eyebrow: "TENTANG KAMI",
    titleLine1: "Tata Kelola Organisasi &",
    titleLine2: "Kepemimpinan Siswa Profesional",
    description:
      "OSIS SMAN 15 Kota Tangerang bergerak sebagai organisasi intra sekolah yang menjembatani aspirasi seluruh siswa, merancang program pengembangan karakter, serta menjalankan struktur kepemimpinan yang akuntabel di bawah bimbingan pimpinan sekolah hingga 7 Seksi Bidang.",
    photo: "/images/BPH_OSIS.jpeg",
    photoAlt: "Pengurus BPH OSIS SMA Negeri 15 Kota Tangerang",
    polaroidCaption: "Keluarga Besar BPH OSIS SMAN 15",
    polaroidNote:
      "“Bersatu dalam visi, bergerak dalam aksi nyata untuk mengharumkan SMA Negeri 15 Kota Tangerang.”",
    stats: [
      {
        id: "pembina",
        value: "3",
        label: "Dewan Pembina",
        icon: "shield",
      },
      {
        id: "jabatan",
        value: "27",
        label: "Struktur Jabatan",
        icon: "users",
      },
      {
        id: "sekbid",
        value: "7",
        label: "Seksi Bidang",
        icon: "award",
      },
    ] satisfies StatItem[],

    // Halaman Khusus Hierarki Lengkap Organisasi (0.1 s/d 7.7)
    hierarchyTitle: "Struktur & Hierarki Jabatan Organisasi",
    hierarchySubtitle:
      "Susunan resmi hierarki kepemimpinan dari Dewan Pelindung & Pembina Sekolah hingga Badan Pengurus Harian, Koordinator, dan 7 Seksi Bidang OSIS SMAN 15 Kota Tangerang.",
    divisions: [
      {
        id: "dewan-pembina",
        bagianLabel: "Bagian 1",
        groupCode: "00",
        title: "Pelindung & Pembina Organisasi",
        subtitle: "Pimpinan Sekolah, Pengarah Kebijakan & Pembina Kesiswaan OSIS",
        category: "pembina",
        layout: "podium-3", // 0.1 Tengah, 0.2 Kanan, 0.3 Kiri
        roles: [
          {
            code: "0.1",
            role: "Kepala Sekolah",
            holder: "", // [ISI NAMA KEPALA SEKOLAH]
            photo: "",  // [KOSONGKAN JIKA BELUM ADA FOTO, CONTOH: "/images/kepsek.jpg"]
            summary:
              "Pelindung dan penanggung jawab tertinggi seluruh kebijakan pendidikan serta pembinaan organisasi kesiswaan di SMA Negeri 15 Kota Tangerang.",
            duties: [
              "Menetapkan kebijakan umum dan pengesahan kepengurusan resmi OSIS SMAN 15 Kota Tangerang.",
              "Memberikan arahan strategis agar kegiatan siswa selaras dengan visi dan misi sekolah.",
            ],
          },
          {
            code: "0.2",
            role: "Wakasek Kesiswaan",
            holder: "", // [ISI NAMA WAKASEK KESISWAAN]
            photo: "",
            summary:
              "Wakil Kepala Sekolah bidang Kesiswaan yang mengoordinasikan kebijakan pembinaan karakter, tata tertib, serta pengembangan potensi siswa.",
            duties: [
              "Menyelaraskan seluruh agenda kegiatan OSIS dan ekstrakurikuler dengan kalender akademik sekolah.",
              "Melakukan supervisi, evaluasi, dan fasilitasi kegiatan pengembangan prestasi siswa.",
            ],
          },
          {
            code: "0.3",
            role: "Pembina OSIS",
            holder: "", // [ISI NAMA PEMBINA OSIS]
            photo: "",
            summary:
              "Pembimbing langsung pengurus OSIS dalam perencanaan, pelaksanaan, administrasi, serta evaluasi setiap kegiatan organisasi.",
            duties: [
              "Mendampingi rapat kerja, kaderisasi pengurus, serta peninjauan proposal dan laporan kegiatan.",
              "Membina kepemimpinan, etika berorganisasi, dan penyelesaian kendala operasional pengurus.",
            ],
          },
        ],
      },
      {
        id: "pimpinan-ketua",
        bagianLabel: "Bagian 2",
        groupCode: "01",
        title: "Jajaran Ketua OSIS",
        subtitle: "Pimpinan Eksekutif & Pengarah Strategis Pengurus OSIS",
        category: "bph",
        layout: "podium-3", // 1.1 Tengah, 1.2 Kanan, 1.3 Kiri
        roles: [
          {
            code: "1.1",
            role: "Ketua Umum",
            holder: "", // [ISI NAMA KETUA UMUM]
            photo: "",
            summary:
              "Penanggung jawab utama jalannya roda kepengurusan, pengambilan keputusan kolektif, serta koordinasi internal dan eksternal OSIS.",
            duties: [
              "Memimpin, mengarahkan, dan mengevaluasi kinerja seluruh jajaran pengurus OSIS.",
              "Menjadi jembatan komunikasi resmi antara pengurus siswa dengan Pembina OSIS dan pimpinan sekolah.",
            ],
          },
          {
            code: "1.2",
            role: "Ketua 1",
            holder: "", // [ISI NAMA KETUA 1]
            photo: "",
            summary:
              "Wakil pimpinan bidang operasional internal yang membantu Ketua Umum dalam mengawasi kesiapan koordinator dan seksi bidang.",
            duties: [
              "Mengoordinasikan teknis pelaksanaan kegiatan internal serta pengawasan kinerja kepanitiaan.",
              "Menggantikan tugas Ketua Umum apabila berhalangan dalam urusan internal organisasi.",
            ],
          },
          {
            code: "1.3",
            role: "Ketua 2",
            holder: "", // [ISI NAMA KETUA 2]
            photo: "",
            summary:
              "Wakil pimpinan bidang pengembangan SDM pengurus, sinergi antar-ekstrakurikuler, serta penguatan solidaritas organisasi.",
            duties: [
              "Memantau kedisiplinan pengurus serta keharmonisan kolaborasi lintas seksi bidang.",
              "Mendampingi evaluasi berkala untuk menjaga efektivitas tata kelola organisasi.",
            ],
          },
        ],
      },
      {
        id: "sekretariat",
        bagianLabel: "Bagian 3",
        groupCode: "02",
        title: "Jajaran Sekretaris",
        subtitle: "Tata Kelola Administrasi, Kesekretariatan & Arsip Resmi",
        category: "bph",
        layout: "equal-2", // 2.1 dan 2.2 Setara
        roles: [
          {
            code: "2.1",
            role: "Sekretaris Umum",
            holder: "", // [ISI NAMA SEKRETARIS UMUM]
            photo: "",
            summary:
              "Kepala administrasi organisasi yang bertanggung jawab atas standarisasi surat-menyurat, proposal, LPJ, dan dokumen resmi OSIS.",
            duties: [
              "Menyusun agenda rapat, notulensi keputusan organisasi, serta laporan pertanggungjawaban.",
              "Mengelola pengarsipan seluruh dokumen resmi dan tata naskah kepanitiaan.",
            ],
          },
          {
            code: "2.2",
            role: "Sekretaris 1",
            holder: "", // [ISI NAMA SEKRETARIS 1]
            photo: "",
            summary:
              "Pelaksana kesekretariatan yang mendampingi Sekretaris Umum dalam pendataan pengurus, jadwal agenda, dan surat kepanitiaan.",
            duties: [
              "Mendokumentasikan daftar hadir rapat, inventaris organisasi, serta korespondensi acara.",
              "Membantu peninjauan kelengkapan format administrasi dari setiap seksi bidang.",
            ],
          },
        ],
      },
      {
        id: "kebendaharaan",
        bagianLabel: "Bagian 4",
        groupCode: "03",
        title: "Jajaran Bendahara",
        subtitle: "Manajemen Keuangan, Anggaran & Akuntabilitas Kas",
        category: "bph",
        layout: "equal-2", // 3.1 dan 3.2 Setara
        roles: [
          {
            code: "3.1",
            role: "Bendahara Umum",
            holder: "", // [ISI NAMA BENDAHARA UMUM]
            photo: "",
            summary:
              "Penanggung jawab utama perencanaan anggaran, pengelolaan arus kas organisasi, serta transparansi pelaporan keuangan OSIS.",
            duties: [
              "Menyusun rencana anggaran biaya (RAB) serta mengotorisasi pemasukan dan pengeluaran dana.",
              "Membuat pembukuan keuangan berkala yang akuntabel kepada Ketua Umum dan Pembina OSIS.",
            ],
          },
          {
            code: "3.2",
            role: "Bendahara 1",
            holder: "", // [ISI NAMA BENDAHARA 1]
            photo: "",
            summary:
              "Pengelola administrasi kas rutin serta verifikasi bukti transaksi keuangan setiap kepanitiaan kegiatan.",
            duties: [
              "Mencatat kas rutin pengurus serta memeriksa kelengkapan nota dan laporan keuangan panitia.",
              "Mendampingi Bendahara Umum dalam rekapitulasi anggaran pasca-pelaksanaan acara.",
            ],
          },
        ],
      },
      {
        id: "divisi-humas",
        bagianLabel: "Bagian 5",
        groupCode: "04",
        title: "Koordinator Humas",
        subtitle: "Komunikasi Publik, Media Informasi & Relasi Eksternal",
        category: "koordinator",
        layout: "humas-1-3", // 4.1 di Tengah Atas; bawahnya 4.2 Tengah, 4.3 Kanan, 4.4 Kiri
        roles: [
          {
            code: "4.1",
            role: "Koor Humas",
            holder: "", // [ISI NAMA KOOR HUMAS]
            photo: "",
            summary:
              "Pimpinan divisi Hubungan Masyarakat yang mengarahkan strategi komunikasi, publikasi informasi, serta kemitraan eksternal OSIS.",
            duties: [
              "Mengatur alur penyampaian informasi resmi kepada warga sekolah dan mitra luar sekolah.",
              "Mengoordinasikan pembagian tugas Koor 1, Koor 2, dan Koor 3 dalam setiap agenda.",
            ],
          },
          {
            code: "4.2",
            role: "Koor 1",
            holder: "", // [ISI NAMA KOOR 1 HUMAS]
            photo: "",
            summary:
              "Koordinator Humas bidang komunikasi internal dan sosialisasi kegiatan kepada seluruh tingkatan kelas di lingkungan sekolah.",
            duties: [
              "Menyampaikan pengumuman resmi dan sosialisasi partisipasi siswa dalam agenda OSIS.",
              "Menghimpun aspirasi serta masukan dari perwakilan kelas.",
            ],
          },
          {
            code: "4.3",
            role: "Koor 2",
            holder: "", // [ISI NAMA KOOR 2 HUMAS]
            photo: "",
            summary:
              "Koordinator Humas bidang media digital, pengelolaan konten media sosial resmi, serta citra publik organisasi.",
            duties: [
              "Mengelola jadwal publikasi konten informasi di kanal Instagram, TikTok, dan portal digital OSIS.",
              "Menjaga konsistensi identitas visual dan bahasa komunikasi publik organisasi.",
            ],
          },
          {
            code: "4.4",
            role: "Koor 3",
            holder: "", // [ISI NAMA KOOR 3 HUMAS]
            photo: "",
            summary:
              "Koordinator Humas bidang relasi antar-sekolah, tamu undangan, serta koordinasi dukungan kemitraan acara.",
            duties: [
              "Menjalin komunikasi dan silaturahmi dengan OSIS sekolah lain maupun mitra pendukung acara.",
              "Menangani keprotokolan dan penyambutan tamu pada kegiatan resmi sekolah.",
            ],
          },
        ],
      },
      {
        id: "sie-kerapihan",
        bagianLabel: "Bagian 6",
        groupCode: "05",
        title: "Sie. Kerapihan",
        subtitle: "Penegakan Tata Tertib Atribut & Keteladanan Sikap Siswa",
        category: "koordinator",
        layout: "equal-2", // 5.1 dan 5.2 Setara
        roles: [
          {
            code: "5.1",
            role: "Koor Umum Sie. Kerapihan",
            holder: "", // [ISI NAMA KOOR UMUM SIE KERAPIHAN]
            photo: "",
            summary:
              "Penanggung jawab utama pembinaan kedisiplinan berseragam, kelengkapan atribut, dan kerapihan penampilan siswa.",
            duties: [
              "Menyusun jadwal pemantauan kerapihan atribut bersama bidang kesiswaan sekolah.",
              "Memberikan keteladanan etika dan kerapihan bagi seluruh pengurus maupun siswa.",
            ],
          },
          {
            code: "5.2",
            role: "Koor 1 Sie Kerapihan",
            holder: "", // [ISI NAMA KOOR 1 SIE KERAPIHAN]
            photo: "",
            summary:
              "Pelaksana operasional penertiban kerapihan harian, upacara bendera, serta ketertiban barisan pada kegiatan sekolah.",
            duties: [
              "Melaksanakan pemeriksaan rutin kelengkapan atribut seragam siswa secara humanis dan tertib.",
              "Membantu pengaturan ketertiban peserta saat apel, upacara, dan acara resmi sekolah.",
            ],
          },
        ],
      },
      {
        id: "sie-kebersihan",
        bagianLabel: "Bagian 6 • Lingkungan",
        groupCode: "06",
        title: "Sie. Kebersihan",
        subtitle: "Kepedulian Lingkungan, Kenyamanan & Keasrian Sekolah",
        category: "koordinator",
        layout: "equal-2", // 6.1 dan 6.2 Setara
        roles: [
          {
            code: "6.1",
            role: "Koor Umum Sie. Kebersihan",
            holder: "", // [ISI NAMA KOOR UMUM SIE KEBERSIHAN]
            photo: "",
            summary:
              "Penanggung jawab gerakan kebersihan lingkungan sekolah, edukasi pengelolaan sampah, dan standar kebersihan setiap acara OSIS.",
            duties: [
              "Menginisiasi kampanye lingkungan sekolah bersih, sehat, dan nyaman bagi warga SMAN 15.",
              "Mengawasi kesiapan serta pemulihan kebersihan area sebelum dan sesudah kegiatan OSIS.",
            ],
          },
          {
            code: "6.2",
            role: "Koor 1 Sie Kebersihan",
            holder: "", // [ISI NAMA KOOR 1 SIE KEBERSIHAN]
            photo: "",
            summary:
              "Pelaksana lapangan pemantauan kebersihan area kelas, fasilitas umum siswa, serta evaluasi lomba kebersihan.",
            duties: [
              "Mendampingi pelaksanaan gerakan kebersihan rutin atau penilaian kebersihan antarkelas.",
              "Berkoordinasi dengan panitia perlengkapan terkait penyediaan titik tempat sampah acara.",
            ],
          },
        ],
      },
      {
        id: "seksi-bidang",
        bagianLabel: "Seksi Bidang 1 – 7",
        groupCode: "07",
        title: "Seksi Bidang (Sekbid 1 – 7)",
        subtitle: "Unit Pelaksana Teknis Pengembangan Bakat, Karakter & Prestasi Siswa",
        category: "sekbid",
        layout: "sekbid-grid",
        roles: [
          {
            code: "7.1",
            role: "Sekbid 1 Ketuhanan",
            holder: "", // [ISI NAMA PENGURUS SEKBID 1]
            photo: "/images/sekbid/2.1.png",
            summary:
              "Membina keimanan, ketakwaan terhadap Tuhan Yang Maha Esa, toleransi antarumat beragama, serta peringatan hari besar keagamaan.",
            duties: [
              "Menyelenggarakan kegiatan kerohanian rutin, kajian, doa bersama, dan bakti sosial keagamaan.",
              "Menumbuhkan budaya toleransi, akhlak mulia, serta kerukunan seluruh warga sekolah.",
            ],
          },
          {
            code: "7.2",
            role: "Sekbid 2 Pengabdian Negara",
            holder: "", // [ISI NAMA PENGURUS SEKBID 2]
            photo: "/images/sekbid/2.2.png",
            summary:
              "Menguatkan wawasan kebangsaan, semangat cinta tanah air, kedisiplinan upacara bendera, serta peringatan hari besar nasional.",
            duties: [
              "Mengoordinasikan pelaksanaan upacara bendera dan peringatan Hari Kemerdekaan maupun hari nasional.",
              "Menanamkan nilai bela negara, patriotisme, serta kepedulian kebangsaan di kalangan siswa.",
            ],
          },
          {
            code: "7.3",
            role: "Sekbid 3 Sains",
            holder: "", // [ISI NAMA PENGURUS SEKBID 3]
            photo: "/images/sekbid/2.3.png",
            summary:
              "Mendorong budaya literasi ilmiah, inovasi akademik, pemanfaatan ilmu pengetahuan & teknologi, serta kompetisi sains siswa.",
            duties: [
              "Memfasilitasi kegiatan edukatif, seminar/simposium ilmiah, cerdas cermat, dan literasi sains.",
              "Mendukung minat siswa dalam ajang olimpiade akademik dan karya tulis ilmiah.",
            ],
          },
          {
            code: "7.4",
            role: "Sekbid 4 Keorganisasian",
            holder: "", // [ISI NAMA PENGURUS SEKBID 4]
            photo: "/images/sekbid/2.4.png",
            summary:
              "Mengembangkan kapasitas kepemimpinan, kaderisasi pengurus, pelatihan manajemen organisasi (LDKS), dan tata kelola keorganisasian.",
            duties: [
              "Merancang program regenerasi, seleksi pengurus baru, MPLS, serta Latihan Dasar Kepemimpinan Siswa.",
              "Meningkatkan keterampilan public speaking, problem solving, dan kerja tim siswa.",
            ],
          },
          {
            code: "7.5",
            role: "Sekbid 5 Olahraga",
            holder: "", // [ISI NAMA PENGURUS SEKBID 5]
            photo: "/images/sekbid/2.5.png",
            summary:
              "Memfasilitasi kebugaran jasmani, sportivitas, kompetisi olahraga antarkelas (Classmeeting), dan pengembangan prestasi atlet siswa.",
            duties: [
              "Menyelenggarakan turnamen olahraga Classmeeting serta kegiatan kebugaran bersama.",
              "Berkoordinasi dengan ekstrakurikuler olahraga dalam mendukung delegasi pertandingan siswa.",
            ],
          },
          {
            code: "7.6",
            role: "Sekbid 6 Kesenian",
            holder: "", // [ISI NAMA PENGURUS SEKBID 6]
            photo: "/images/sekbid/2.6.png",
            summary:
              "Mewadahi ekspresi seni, musik, tari, sastra, pelestarian budaya daerah, serta penyelenggaraan panggung apresiasi dan pentas seni.",
            duties: [
              "Mengelola pertunjukan bakat siswa, festival budaya, dan puncak apresiasi seni sekolah.",
              "Mendorong kreativitas artistik dan kolaborasi lintas ekstrakurikuler bidang kesenian.",
            ],
          },
          {
            code: "7.7",
            role: "Sekbid 7 Beladiri",
            holder: "", // [ISI NAMA PENGURUS SEKBID 7]
            photo: "/images/sekbid/2.7.png",
            summary:
              "Membina ketangkasan fisik, mentalitas tangguh, sportivitas cabang beladiri, serta sinergi ekstrakurikuler beladiri di sekolah.",
            duties: [
              "Mendukung pembinaan prestasi, demonstrasi ekstrakurikuler, dan kejuaraan cabang beladiri siswa.",
              "Menanamkan nilai pengendalian diri, kedisiplinan fisik, dan rasa percaya diri yang positif.",
            ],
          },
        ],
      },
    ] satisfies OrgDivisionGroup[],
  },

  // Section 3: Program Kerja (Full Showcase Auto-Slider Kanan ke Kiri + Kontrol Manual)
  programs: {
    eyebrow: "PROGRAM KERJA UNGGULAN",
    title: "Inisiatif & Kegiatan Strategis OSIS",
    subtitle:
      "Rangkaian program kerja terencana yang dirancang untuk mengembangkan kepemimpinan, wawasan akademik, nasionalisme, serta kreativitas seluruh siswa SMAN 15 Kota Tangerang.",
    autoSlideIntervalMs: 5500,
    items: [
      {
        id: "mpls",
        title: "Masa Pengenalan Lingkungan Sekolah (MPLS)",
        category: "Kaderisasi & Orientasi",
        schedule: "Awal Tahun Ajaran",
        image: "/images/prog-mpls.jpg",
        description:
          "Program penyambutan peserta didik baru SMA Negeri 15 Kota Tangerang secara edukatif dan inspiratif guna mengenalkan budaya akademik, tata tertib, profil ekstrakurikuler, serta karakter siswa berintegritas.",
        highlights: ["Pengenalan Budaya Sekolah", "Parade Ekstrakurikuler", "Pembentukan Karakter"],
      },
      {
        id: "simposium",
        title: "Simposium & Forum Wawasan Pemuda",
        category: "Sains, Literasi & Kepemudaan",
        schedule: "Program Tahunan",
        image: "/images/slides/1.3.jpg",
        description:
          "Forum diskusi interaktif dan seminar kepemudaan yang menghadirkan narasumber inspiratif untuk memperluas cara pandang kritis, semangat inovasi, serta kesiapan generasi muda menghadapi masa depan.",
        highlights: ["Diskusi Interaktif", "Pengembangan Wawasan", "Kolaborasi Pelajar"],
      },
      {
        id: "hut-ri",
        title: "Semarak Gebyar Kemerdekaan RI",
        category: "Pengabdian Negara & Nasionalisme",
        schedule: "Agustus",
        image: "/images/slides/1.5.jpg",
        description:
          "Penyelenggaraan upacara peringatan HUT Kemerdekaan Republik Indonesia yang khidmat diikuti dengan rangkaian perlombaan kreatif antarkelas untuk mempererat persatuan dan jiwa nasionalisme.",
        highlights: ["Upacara Kemerdekaan", "Semarak Lomba Rakyat", "Solidaritas Antarkelas"],
      },
      {
        id: "ldks",
        title: "Latihan Dasar Kepemimpinan Siswa (LDKS)",
        category: "Keorganisasian & Kepemimpinan",
        schedule: "Pergantian Periode",
        image: "/images/prog-ldks.jpg",
        description:
          "Pelatihan intensif manajemen organisasi, komunikasi publik, tata kelola kesekretariatan, dan kepemimpinan tim bagi calon pengurus OSIS agar siap mengemban amanah secara profesional.",
        highlights: ["Manajemen Organisasi", "Public Speaking", "Problem Solving Tim"],
      },
      {
        id: "apresiasi-seni",
        title: "Pentas Seni & Apresiasi Kreativitas Siswa",
        category: "Kesenian & Kreativitas",
        schedule: "Akhir Semester",
        image: "/images/slides/1.7.jpg",
        description:
          "Panggung ekspresi seni musik, tari, budaya, dan karya kreatif siswa SMAN 15 Kota Tangerang yang dikemas secara modern sebagai puncak perayaan bakat dan kolaborasi warga sekolah.",
        highlights: ["Panggung Musik & Budaya", "Pameran Karya Siswa", "Kolaborasi Ekskul"],
      },
      {
        id: "classmeeting",
        title: "Pekan Olahraga & Classmeeting",
        category: "Olahraga & Sportivitas",
        schedule: "Pasca Penilaian Semester",
        image: "/images/prog-pensi.jpg",
        description:
          "Kompetisi cabang olahraga dan ketangkasan antarkelas pasca-ujian semester untuk menyegarkan semangat belajar sekaligus menjunjung tinggi nilai sportivitas dan kekompakan.",
        highlights: ["Turnamen Antarkelas", "Menjunjung Sportivitas", "Penghargaan Juara"],
      },
    ] satisfies ProgramItem[],
  },

  // Section 4: Sambutan & Testimoni (Dilengkapi Ruang Foto Pemberi Pendapat)
  testimonials: {
    eyebrow: "SAMBUTAN & PANDANGAN",
    title: "Suara Warga Sekolah Tentang OSIS",
    subtitle:
      "Apresiasi serta pandangan dari pihak sekolah, pengurus, dan siswa terhadap kontribusi nyata OSIS SMAN 15 Kota Tangerang.",
    items: [
      {
        id: "t1",
        quote:
          "OSIS SMAN 15 Kota Tangerang terus menunjukkan dedikasi tinggi dan tata kelola yang matang dalam menggerakkan kegiatan positif siswa, menjaga kedisiplinan, serta mengharumkan nama baik sekolah.",
        name: "Pembina OSIS", // [ISI NAMA PEMBINA / KEPALA SEKOLAH]
        role: "Pembina Kesiswaan SMA Negeri 15 Kota Tangerang",
        initials: "PO",
        photo: "", // [ISI PATH FOTO, CONTOH: "/images/pembina.jpg"]
      },
      {
        id: "t2",
        quote:
          "Kami berkomitmen menjadikan OSIS sebagai organisasi siswa yang modern, transparan, dan terbuka bagi seluruh siswa untuk berkarya, berprestasi, serta menyalurkan aspirasi.",
        name: "Ketua Umum OSIS", // [ISI NAMA KETUA UMUM OSIS]
        role: "BPH OSIS SMAN 15 Kota Tangerang",
        initials: "KO",
        photo: "", // [ISI PATH FOTO, CONTOH: "/images/ketua-osis.jpg"]
      },
      {
        id: "t3",
        quote:
          "Setiap kegiatan yang dihadirkan OSIS selalu dikemas rapi, seru, dan memberi ruang luas bagi bakat serta aspirasi teman-teman di sekolah.",
        name: "Perwakilan Siswa", // [ISI NAMA PERWAKILAN SISWA]
        role: "Siswa SMA Negeri 15 Kota Tangerang",
        initials: "PS",
        photo: "", // [ISI PATH FOTO, CONTOH: "/images/siswa.jpg"]
      },
    ] satisfies TestimonialItem[],
  },

  // Section 4: Footer & Kontak Resmi
  contact: {
    eyebrow: "HUBUNGI KAMI",
    title: "Mari Berkolaborasi",
    description:
      "Punya saran, aspirasi kegiatan siswa, atau undangan kemitraan antar-sekolah? Tim Humas & Pengurus OSIS SMAN 15 Kota Tangerang siap terhubung dengan Anda.",
    ctaLabel: "Kirim Aspirasi",
    address: "Jl. Villa Tangerang Regency, Periuk, Kota Tangerang, Banten",
    phone: "+62 8xx-xxxx-xxxx (Isi Nomor Humas)",
    email: "osissman15tng@gmail.com",
    website: "@osissman15tng",
    socials: {
      instagram:
        "https://www.instagram.com/osissman15tng?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==",
      tiktok:
        "https://www.tiktok.com/@osissman15tng?is_from_webapp=1&sender_device=pc",
      email: "mailto:osissman15tng@gmail.com",
    },
  },
  copyright: "© 2027 OSIS SMAN 15 Kota Tangerang. Hak Cipta Dilindungi.",
} as const;
