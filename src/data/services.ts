/**
 * Daftar layanan. Setiap item otomatis menjadi halaman
 * /layanan/<slug>/ lengkap dengan title, meta, schema, dan FAQ.
 *
 * Menambah layanan baru = tambah satu objek di array ini.
 * priceFrom: null berarti harga ditampilkan "Konsultasikan".
 */
export interface Service {
  slug: string;
  name: string;
  /** Title tag (maks. ±60 karakter) */
  seoTitle: string;
  /** Meta description (±150 karakter) */
  seoDescription: string;
  h1: string;
  summary: string;
  intro: string[];
  icon: 'page' | 'building' | 'cart' | 'plane' | 'news' | 'layers' | 'app';
  priceFrom: number | null;
  renewal?: string;
  /** Tampilan kartu harga (hanya untuk layanan yang punya harga). */
  plan?: {
    /** Label kecil di pojok kartu, mis. "Best Seller". */
    badge: string;
    /** Satu kalimat: paket ini cocok untuk siapa. */
    tagline: string;
    /** Catatan kecil di bawah tombol. */
    note: string;
    /** true = kartu disorot (warna gelap). Pakai di satu paket saja. */
    highlight?: boolean;
    /** Satu baris pembeda utama yang ditonjolkan, mis. "6 halaman · Domain .com / .id". */
    key: string;
    /** 3–4 poin yang membedakan paket ini. Fitur dasar yang sama di semua paket tidak diulang. */
    points: string[];
  };
  features: string[];
  suitableFor: string[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'jasa-website-company-profile',
    name: 'Jasa Website Company Profile',
    seoTitle: 'Jasa Website Company Profile Perusahaan | WebBisnismu',
    seoDescription:
      'Jasa website company profile untuk perusahaan, CV, dan instansi. Desain profesional, multi bahasa, SEO, dan mudah dikelola. Mulai Rp1 juta.',
    h1: 'Jasa Pembuatan Website Company Profile Perusahaan',
    summary:
      'Tampilkan profil, layanan, dan pengalaman perusahaan secara terstruktur dan profesional.',
    intro: [
      'Website company profile adalah wajah perusahaan di internet. Calon klien, mitra, hingga calon karyawan akan menilai kredibilitas perusahaan Anda dari sini.',
      'Kami menyusun profil, layanan, portofolio, dan kontak perusahaan dalam struktur yang jelas, dengan desain yang mewakili karakter bisnis Anda.',
    ],
    icon: 'building',
    priceFrom: 1_000_000,
    renewal: 'Perpanjangan Rp600.000/tahun',
    plan: {
      badge: 'Best Seller',
      tagline: 'Pilihan utama perusahaan untuk tampil kredibel dan profesional di internet.',
      note: 'Sudah termasuk domain & hosting tahun pertama. Perpanjangan Rp600.000/tahun.',
      highlight: true,
      key: '6 halaman · Domain .com / .id',
      points: ['Semua fitur dasar', 'Fitur multi bahasa', 'Profil, layanan, portofolio & kontak tersusun rapi', 'Cocok untuk Bisnis, Perusahaan, Startup, dan Instansi'],
    },
    features: [
      '6 halaman',
      'Domain .com / .id',
      'Free hosting',
      'Desain modern & profesional',
      'Mobile friendly',
      'Akses login admin',
      'Setting SEO',
      'Fitur multi bahasa',
      'Free revisi',
    ],
    suitableFor: ['Perusahaan & PT', 'CV dan usaha jasa', 'Instansi & yayasan', 'Kontraktor & manufaktur'],
    faqs: [
      {
        q: 'Halaman apa saja yang biasanya ada di website company profile?',
        a: 'Umumnya Beranda, Tentang Kami, Layanan atau Produk, Portofolio, dan Kontak. Struktur akhir disesuaikan dengan kebutuhan perusahaan Anda.',
      },
      {
        q: 'Apakah website company profile bisa dua bahasa?',
        a: 'Bisa. Paket company profile sudah mendukung fitur multi bahasa.',
      },
    ],
  },
  {
    slug: 'jasa-website-landing-page',
    name: 'Jasa Website Landing Page',
    seoTitle: 'Jasa Website Landing Page Profesional | WebBisnismu',
    seoDescription:
      'Jasa website landing page untuk promosi produk, jasa, atau kampanye iklan. Fokus konversi, cepat, dan mobile friendly. Mulai Rp500 ribu.',
    h1: 'Jasa Pembuatan Website Landing Page',
    summary:
      'Satu halaman fokus promosi untuk produk, jasa, atau kampanye dengan ajakan bertindak yang jelas.',
    intro: [
      'Landing page dirancang untuk satu tujuan: membuat pengunjung menghubungi Anda, mendaftar, atau membeli. Cocok untuk kampanye iklan Google maupun media sosial.',
      'Informasi disusun ringkas dan persuasif, dengan tombol WhatsApp yang mudah dijangkau di setiap bagian.',
    ],
    icon: 'page',
    priceFrom: 500_000,
    renewal: 'Perpanjangan Rp350.000/tahun',
    plan: {
      badge: 'Paling hemat',
      tagline: 'Satu halaman yang fokus untuk promosi produk, layanan, atau kampanye.',
      note: 'Sudah termasuk domain & hosting tahun pertama. Perpanjangan Rp350.000/tahun.',
      key: '1 halaman · Domain .my.id / .biz.id',
      points: ['Semua fitur dasar', 'Fokus pada satu penawaran', 'Cocok untuk iklan Google & Meta'],
    },
    features: [
      '1 halaman',
      'Domain .my.id / .biz.id',
      'Free hosting',
      'Desain modern & profesional',
      'Mobile friendly',
      'Akses login admin',
      'Setting SEO',
      'Free revisi',
    ],
    suitableFor: ['Promosi produk atau jasa', 'Kampanye iklan', 'Peluncuran produk baru', 'Pendaftaran event'],
    faqs: [
      {
        q: 'Apakah landing page cocok untuk iklan Google dan Meta?',
        a: 'Ya. Landing page dibuat fokus pada satu penawaran sehingga cocok menjadi tujuan iklan.',
      },
    ],
  },
  {
    slug: 'jasa-website-toko-online',
    name: 'Jasa Website Toko Online',
    seoTitle: 'Jasa Pembuatan Website Toko Online | WebBisnismu',
    seoDescription:
      'Jasa pembuatan website toko online dengan katalog produk rapi, pemesanan mudah, dan integrasi pembayaran sesuai kebutuhan bisnis Anda.',
    h1: 'Jasa Pembuatan Website Toko Online',
    summary:
      'Katalog produk yang rapi dan mudah dijelajahi, dengan fitur pemesanan sesuai kebutuhan bisnis.',
    intro: [
      'Website toko online membantu pelanggan menemukan dan memesan produk Anda tanpa bergantung pada marketplace.',
      'Katalog, kategori, pencarian, hingga alur pemesanan disesuaikan dengan cara bisnis Anda berjualan.',
    ],
    icon: 'cart',
    priceFrom: null,
    features: [
      'Katalog & kategori produk',
      'Keranjang dan alur pemesanan',
      'Integrasi payment gateway (opsional)',
      'Mobile friendly',
      'Akses login admin',
      'Setting SEO',
    ],
    suitableFor: ['Brand & produsen', 'Distributor B2B', 'Retail', 'Produk UMKM naik kelas'],
    faqs: [
      {
        q: 'Apakah bisa menerima pembayaran online?',
        a: 'Bisa, dengan integrasi payment gateway. Detailnya dibahas saat konsultasi.',
      },
    ],
  },
  {
    slug: 'jasa-website-tour-travel',
    name: 'Jasa Website Tour & Travel',
    seoTitle: 'Jasa Pembuatan Website Tour & Travel | WebBisnismu',
    seoDescription:
      'Jasa pembuatan website tour & travel, umrah, dan rental. Lihat preview website travel Anda dulu, gratis. Kalau cocok, baru DP. Mulai Rp500 ribu.',
    h1: 'Jasa Pembuatan Website Tour & Travel',
    summary:
      'Promosikan paket wisata dan layanan perjalanan dengan tampilan yang menarik dan informatif.',
    intro: [
      'Calon pelanggan travel ingin melihat paket, jadwal, harga, dan bukti perjalanan sebelum memesan. Website yang tepat menjawab semuanya dalam satu tempat.',
      'Kami menyusun halaman paket, galeri, dan tombol pemesanan yang memudahkan calon pelanggan langsung menghubungi tim Anda.',
    ],
    icon: 'plane',
    priceFrom: null,
    features: [
      'Halaman paket wisata',
      'Galeri perjalanan',
      'Tombol pemesanan WhatsApp',
      'Mobile friendly',
      'Akses login admin',
      'Setting SEO',
    ],
    suitableFor: ['Biro perjalanan wisata', 'Travel umrah & haji', 'Rental kendaraan', 'Penyedia trip lokal'],
    faqs: [
      {
        q: 'Apakah paket wisata bisa saya tambah sendiri?',
        a: 'Bisa. Melalui akses login admin Anda dapat menambah dan memperbarui paket kapan saja.',
      },
    ],
  },
  {
    slug: 'jasa-website-portal-berita',
    name: 'Jasa Website Portal Berita',
    seoTitle: 'Jasa Pembuatan Website Portal Berita | WebBisnismu',
    seoDescription:
      'Jasa website portal berita dengan struktur artikel, kategori, dan pencarian yang rapi. Cocok untuk media, organisasi, dan instansi.',
    h1: 'Jasa Pembuatan Website Portal Berita',
    summary:
      'Struktur artikel, kategori, dan pencarian untuk media, organisasi, dan portal informasi.',
    intro: [
      'Portal berita membutuhkan struktur konten yang rapi dan cepat dimuat agar pembaca betah dan mudah ditemukan di mesin pencari.',
      'Kami menyiapkan kategori, tag, pencarian, dan alur kerja redaksi yang memudahkan tim Anda menerbitkan artikel.',
    ],
    icon: 'news',
    priceFrom: null,
    features: [
      'Kategori & tag artikel',
      'Pencarian artikel',
      'Multi penulis',
      'Mobile friendly',
      'Akses login admin',
      'Setting SEO',
    ],
    suitableFor: ['Media online', 'Organisasi & komunitas', 'Instansi pemerintah', 'Portal informasi daerah'],
    faqs: [
      {
        q: 'Apakah bisa untuk banyak penulis?',
        a: 'Bisa. Akun penulis dan editor dapat dibuat sesuai kebutuhan redaksi.',
      },
    ],
  },
  {
    slug: 'jasa-website-custom',
    name: 'Jasa Website Custom',
    seoTitle: 'Jasa Website Custom untuk Perusahaan | WebBisnismu',
    seoDescription:
      'Jasa website custom 7–10 halaman dengan desain eksklusif, multi bahasa, dan integrasi payment gateway. Mulai Rp2,5 juta.',
    h1: 'Jasa Pembuatan Website Custom',
    summary: 'Desain dan fitur yang disesuaikan sepenuhnya dengan alur dan kebutuhan bisnis Anda.',
    intro: [
      'Website custom cocok untuk perusahaan yang membutuhkan lebih dari sekadar profil: halaman lebih banyak, fitur khusus, dan integrasi dengan sistem lain.',
      'Kebutuhan fitur dibahas sejak awal agar pengembangan memiliki arah dan lingkup yang jelas.',
    ],
    icon: 'layers',
    priceFrom: 2_500_000,
    renewal: 'Perpanjangan Rp1.000.000/tahun',
    plan: {
      badge: 'Fleksibel',
      tagline: 'Desain dan fitur disesuaikan dengan alur dan kebutuhan bisnis Anda.',
      note: 'Sudah termasuk domain & hosting tahun pertama. Perpanjangan Rp1.000.000/tahun.',
      key: '7–10 halaman · Domain custom',
      points: ['Semua fitur dasar', 'Fitur multi bahasa', 'Integrasi payment gateway', 'Fitur khusus sesuai kebutuhan'],
    },
    features: [
      '7–10 halaman',
      'Domain custom',
      'Free hosting',
      'Desain modern & profesional',
      'Mobile friendly',
      'Akses login admin',
      'Setting SEO',
      'Fitur multi bahasa',
      'Integrasi payment gateway',
      'Free revisi',
    ],
    suitableFor: ['Perusahaan menengah', 'Bisnis dengan fitur khusus', 'Website multi bahasa', 'Integrasi pembayaran'],
    faqs: [
      {
        q: 'Apa beda website custom dengan company profile?',
        a: 'Website custom memiliki lebih banyak halaman dan fitur khusus seperti integrasi payment gateway, sesuai kebutuhan bisnis Anda.',
      },
    ],
  },
  {
    slug: 'jasa-website-aplikasi',
    name: 'Jasa Website Aplikasi',
    seoTitle: 'Jasa Website Aplikasi Custom untuk Perusahaan | WebBisnismu',
    seoDescription:
      'Jasa website aplikasi custom: absensi, POS kasir, stok, keuangan, klinik, LMS, logistik, dan booking hotel. Mulai Rp5 juta.',
    h1: 'Jasa Pengembangan Website Aplikasi Custom',
    summary: 'Aplikasi web custom: absensi, POS kasir, stok, keuangan, klinik, LMS, hingga booking.',
    intro: [
      'Aplikasi web membantu perusahaan merapikan proses kerja internal: dari absensi karyawan, kasir, stok, hingga pencatatan keuangan, semua dapat diakses melalui browser.',
      'Kami merancang aplikasi sesuai alur kerja perusahaan Anda, bukan sebaliknya.',
    ],
    icon: 'app',
    priceFrom: 5_000_000,
    renewal: 'Biaya mengikuti lingkup pengembangan',
    plan: {
      badge: 'Untuk sistem',
      tagline: 'Aplikasi web custom untuk operasional internal perusahaan.',
      note: 'Harga awal. Biaya akhir mengikuti lingkup fitur yang dikembangkan.',
      key: 'Sistem custom · Domain custom',
      points: ['Absensi, POS kasir, stok & keuangan', 'Klinik, LMS sekolah, logistik & booking', 'Dirancang sesuai alur kerja perusahaan'],
    },
    features: [
      'Aplikasi absensi karyawan',
      'Aplikasi POS kasir',
      'Aplikasi manajemen stok',
      'Aplikasi pencatatan keuangan',
      'Aplikasi klinik & RS',
      'Aplikasi LMS sekolah',
      'Aplikasi tracking logistik',
      'Aplikasi booking hotel',
    ],
    suitableFor: ['Aplikasi absensi karyawan', 'Aplikasi POS kasir', 'Aplikasi manajemen stok', 'Aplikasi pencatatan keuangan', 'Aplikasi klinik & RS', 'Aplikasi LMS sekolah', 'Aplikasi tracking logistik', 'Aplikasi booking hotel'],
    faqs: [
      {
        q: 'Berapa lama pengembangan aplikasi custom?',
        a: 'Tergantung jumlah fitur dan alur yang dibutuhkan. Estimasi disampaikan setelah kebutuhan dibahas saat konsultasi.',
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const formatRupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID');
