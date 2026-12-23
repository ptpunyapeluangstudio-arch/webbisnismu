/**
 * Konten tambahan halaman detail layanan (/layanan/<slug>/).
 * Dipisah dari services.ts agar data inti (harga, fitur, FAQ) tetap ringkas.
 */
type IconName =
  | 'building' | 'briefcase' | 'globe' | 'layers' | 'user' | 'book' | 'cart' | 'target'
  | 'chart' | 'plane' | 'news' | 'app' | 'shield' | 'support' | 'sparkle' | 'heart' | 'page' | 'clock';

export interface ServiceDetail {
  /** Paragraf di samping hero. */
  heroIntro: string;
  /** Tiga poin singkat di bawah tombol hero. */
  heroPoints: [string, string, string];
  /** Kartu ilustrasi hero. */
  mock: { label: string; headline: string; tag: string };
  about: { title: string; text: string; points: { title: string; text: string }[] };
  audiences: { icon: IconName; title: string; text: string }[];
  /** Susunan halaman/modul umum. */
  structure: string[];
  structureTitle: string;
  /** Kategori portofolio yang relevan (lihat src/data/portfolio.ts). */
  portfolioCategories: string[];
  ctaTitle: string;
}

export const serviceDetails: Record<string, ServiceDetail> = {
  'jasa-website-company-profile': {
    heroIntro:
      'Website company profile untuk menyampaikan profil, layanan, portofolio, dan informasi perusahaan dalam struktur yang rapi, kredibel, serta nyaman diakses dari desktop maupun ponsel.',
    heroPoints: ['Desain profesional', 'Free domain & hosting', 'Mulai 6 halaman'],
    mock: { label: 'Company profile', headline: 'Profil. Layanan. Portofolio. Kredibilitas.', tag: 'Korporat · Responsif · Kredibel' },
    about: {
      title: 'Website yang membantu perusahaan tampil lebih jelas dan terpercaya.',
      text: 'Website company profile menjadi pusat informasi resmi perusahaan di internet. Struktur halaman yang tepat membuat profil, layanan, pengalaman, dan kontak tersampaikan lengkap tanpa membuat pengunjung kebingungan.',
      points: [
        { title: 'Identitas perusahaan', text: 'Menampilkan profil dan karakter perusahaan secara konsisten.' },
        { title: 'Informasi terstruktur', text: 'Konten dipisahkan ke halaman yang mudah dipahami.' },
        { title: 'Kredibilitas digital', text: 'Membantu calon klien menemukan informasi resmi perusahaan.' },
      ],
    },
    audiences: [
      { icon: 'building', title: 'Perusahaan & PT', text: 'Menampilkan profil, layanan, legalitas, dan pengalaman perusahaan secara resmi.' },
      { icon: 'briefcase', title: 'CV & usaha jasa', text: 'Membangun identitas digital profesional untuk meyakinkan calon pelanggan.' },
      { icon: 'globe', title: 'Instansi & yayasan', text: 'Menyampaikan profil, program, dan informasi lembaga dalam struktur yang rapi.' },
      { icon: 'layers', title: 'Kontraktor & manufaktur', text: 'Menampilkan proyek, kapasitas produksi, dan cakupan pekerjaan perusahaan.' },
      { icon: 'user', title: 'Konsultan & profesional', text: 'Memperkenalkan kompetensi, layanan, dan alur konsultasi secara profesional.' },
      { icon: 'book', title: 'Institusi pendidikan', text: 'Menyusun profil institusi, program, publikasi, dan kontak dalam satu website.' },
    ],
    structureTitle: 'Informasi perusahaan disusun ke halaman yang jelas.',
    structure: ['Beranda', 'Tentang Kami', 'Layanan', 'Produk / Jasa', 'Portofolio', 'Artikel / Berita', 'Kontak'],
    portfolioCategories: ['Company Profile', 'Website Properti'],
    ctaTitle: 'Bangun representasi digital perusahaan yang lebih profesional.',
  },
  'jasa-website-landing-page': {
    heroIntro:
      'Landing page satu halaman yang fokus pada satu tujuan: memperkenalkan produk atau layanan dan mengarahkan pengunjung untuk menghubungi Anda melalui WhatsApp.',
    heroPoints: ['Fokus konversi', 'Free domain & hosting', 'Mulai Rp500rb'],
    mock: { label: 'Landing page', headline: 'Satu halaman. Satu tujuan. Lebih banyak prospek.', tag: 'Promosi · Iklan · WhatsApp' },
    about: {
      title: 'Halaman tunggal yang dirancang untuk mengubah pengunjung menjadi prospek.',
      text: 'Landing page cocok untuk kampanye iklan, promosi produk, atau peluncuran layanan baru. Isinya ringkas dan terarah agar pengunjung cepat memahami penawaran lalu mengambil tindakan.',
      points: [
        { title: 'Pesan yang fokus', text: 'Satu penawaran utama tanpa distraksi menu yang berlebihan.' },
        { title: 'Ajakan yang jelas', text: 'Tombol WhatsApp dan form ditempatkan di titik yang tepat.' },
        { title: 'Siap untuk iklan', text: 'Cepat dimuat dan siap dipasang tracking iklan.' },
      ],
    },
    audiences: [
      { icon: 'target', title: 'Promosi produk atau jasa', text: 'Menjelaskan satu penawaran utama secara ringkas dan meyakinkan.' },
      { icon: 'chart', title: 'Kampanye iklan', text: 'Halaman tujuan untuk iklan Google, Meta, atau TikTok.' },
      { icon: 'sparkle', title: 'Peluncuran produk baru', text: 'Memperkenalkan produk baru beserta keunggulan dan harganya.' },
      { icon: 'clock', title: 'Pendaftaran event', text: 'Informasi acara, jadwal, dan tombol pendaftaran dalam satu halaman.' },
    ],
    structureTitle: 'Alur satu halaman yang mengarahkan pengunjung untuk menghubungi Anda.',
    structure: ['Headline & penawaran', 'Masalah & solusi', 'Keunggulan', 'Testimoni', 'Harga / paket', 'FAQ', 'Tombol WhatsApp'],
    portfolioCategories: ['Landing Page'],
    ctaTitle: 'Siapkan landing page yang siap menerima prospek.',
  },
  'jasa-website-toko-online': {
    heroIntro:
      'Website toko online dengan katalog produk, kategori, dan alur pemesanan yang memudahkan pelanggan menemukan serta memesan produk Anda langsung dari website sendiri.',
    heroPoints: ['Katalog & kategori', 'Alur pemesanan', 'Mudah dikelola'],
    mock: { label: 'Toko online', headline: 'Katalog rapi. Pesan mudah. Penjualan tumbuh.', tag: 'Produk · Keranjang · Pembayaran' },
    about: {
      title: 'Toko online milik sendiri, tidak bergantung sepenuhnya pada marketplace.',
      text: 'Website toko online memberi Anda kendali atas tampilan brand, data pelanggan, dan alur penjualan. Produk dikelompokkan dengan rapi dan informasi harga mudah diperbarui dari dashboard.',
      points: [
        { title: 'Brand lebih kuat', text: 'Tampilan toko mengikuti identitas brand Anda.' },
        { title: 'Katalog terstruktur', text: 'Produk, kategori, dan variasi tersusun rapi.' },
        { title: 'Pemesanan mudah', text: 'Keranjang, checkout, atau pemesanan via WhatsApp.' },
      ],
    },
    audiences: [
      { icon: 'sparkle', title: 'Brand & produsen', text: 'Menjual produk langsung ke pelanggan dengan identitas brand sendiri.' },
      { icon: 'layers', title: 'Distributor B2B', text: 'Katalog produk lengkap untuk reseller dan pembeli grosir.' },
      { icon: 'cart', title: 'Retail', text: 'Toko fisik yang ingin melayani pemesanan secara online.' },
      { icon: 'chart', title: 'Produk UMKM naik kelas', text: 'Tampil lebih profesional dibanding hanya berjualan di media sosial.' },
    ],
    structureTitle: 'Struktur toko online yang memudahkan pelanggan berbelanja.',
    structure: ['Beranda', 'Kategori', 'Detail Produk', 'Keranjang', 'Checkout', 'Status Pesanan', 'Kontak'],
    portfolioCategories: ['Toko Online', 'Landing Page'],
    ctaTitle: 'Bangun toko online dengan identitas brand Anda sendiri.',
  },
  'jasa-website-tour-travel': {
    heroIntro:
      'Website tour & travel untuk menampilkan paket perjalanan, galeri, jadwal, dan harga dengan tampilan menarik, lengkap dengan tombol pemesanan langsung ke WhatsApp.',
    heroPoints: ['Halaman paket wisata', 'Galeri perjalanan', 'Pemesanan via WhatsApp'],
    mock: { label: 'Tour & travel', headline: 'Paket wisata yang menarik dan mudah dipesan.', tag: 'Paket · Galeri · Booking' },
    about: {
      title: 'Paket perjalanan yang tampil meyakinkan sejak kunjungan pertama.',
      text: 'Calon pelanggan travel ingin melihat detail paket, itinerary, harga, dan bukti perjalanan sebelum memesan. Website travel menyajikan semuanya dengan rapi dan mudah diperbarui.',
      points: [
        { title: 'Paket terstruktur', text: 'Itinerary, fasilitas, dan harga per paket.' },
        { title: 'Visual menarik', text: 'Galeri foto destinasi dan dokumentasi trip.' },
        { title: 'Booking cepat', text: 'Tombol pemesanan langsung ke WhatsApp admin.' },
      ],
    },
    audiences: [
      { icon: 'plane', title: 'Biro perjalanan wisata', text: 'Menampilkan paket tour domestik dan internasional.' },
      { icon: 'heart', title: 'Travel umrah & haji', text: 'Informasi paket, jadwal keberangkatan, dan legalitas biro.' },
      { icon: 'target', title: 'Rental kendaraan', text: 'Daftar armada, harga sewa, dan pemesanan cepat.' },
      { icon: 'globe', title: 'Penyedia trip lokal', text: 'Open trip, private trip, dan aktivitas wisata daerah.' },
    ],
    structureTitle: 'Struktur website travel yang memudahkan calon peserta memilih paket.',
    structure: ['Beranda', 'Paket Wisata', 'Detail Paket', 'Galeri', 'Testimoni', 'Tentang Kami', 'Kontak'],
    portfolioCategories: ['Tour & Travel'],
    ctaTitle: 'Tampilkan paket perjalanan Anda secara lebih meyakinkan.',
  },
  'jasa-website-portal-berita': {
    heroIntro:
      'Website portal berita dengan struktur kategori, tag, pencarian, dan dukungan multi penulis untuk media online, organisasi, maupun portal informasi daerah.',
    heroPoints: ['Kategori & tag', 'Multi penulis', 'Siap SEO'],
    mock: { label: 'Portal berita', headline: 'Berita tersusun rapi dan mudah ditemukan.', tag: 'Kategori · Redaksi · SEO' },
    about: {
      title: 'Platform publikasi yang rapi untuk redaksi dan nyaman bagi pembaca.',
      text: 'Portal berita membutuhkan struktur kategori yang jelas, alur kerja penulis dan editor, serta halaman yang cepat dibuka agar pembaca betah dan artikel mudah ditemukan di mesin pencari.',
      points: [
        { title: 'Struktur redaksi', text: 'Peran penulis, editor, dan admin terpisah.' },
        { title: 'Navigasi pembaca', text: 'Kategori, tag, dan pencarian artikel.' },
        { title: 'Siap mesin pencari', text: 'Struktur artikel ramah SEO dan cepat dimuat.' },
      ],
    },
    audiences: [
      { icon: 'news', title: 'Media online', text: 'Portal berita umum maupun media dengan topik khusus.' },
      { icon: 'user', title: 'Organisasi & komunitas', text: 'Publikasi kegiatan, artikel, dan pengumuman anggota.' },
      { icon: 'building', title: 'Instansi pemerintah', text: 'Informasi publik, berita kegiatan, dan pengumuman resmi.' },
      { icon: 'globe', title: 'Portal informasi daerah', text: 'Berita lokal, agenda, dan informasi wilayah.' },
    ],
    structureTitle: 'Struktur portal yang memudahkan redaksi dan pembaca.',
    structure: ['Beranda', 'Kategori', 'Detail Berita', 'Tag', 'Pencarian', 'Profil Redaksi', 'Kontak'],
    portfolioCategories: ['Portal Berita'],
    ctaTitle: 'Bangun portal berita yang rapi dan mudah dikelola redaksi.',
  },
  'jasa-website-custom': {
    heroIntro:
      'Website custom dengan desain dan fitur yang disesuaikan sepenuhnya dengan alur bisnis Anda, mulai dari multi bahasa, integrasi pembayaran, hingga fitur khusus perusahaan.',
    heroPoints: ['Desain eksklusif', 'Fitur sesuai kebutuhan', '7–10 halaman'],
    mock: { label: 'Website custom', headline: 'Desain dan fitur mengikuti alur bisnis Anda.', tag: 'Custom · Integrasi · Skalabel' },
    about: {
      title: 'Bukan sekadar website, tapi solusi digital untuk perusahaan Anda!',
      text: 'Website custom dirancang dari nol berdasarkan tujuan bisnis, alur pengguna, dan fitur yang benar-benar dibutuhkan, sehingga website tetap relevan saat bisnis berkembang.',
      points: [
        { title: 'Desain eksklusif', text: 'Tampilan dibuat khusus untuk identitas brand Anda.' },
        { title: 'Fitur fleksibel', text: 'Multi bahasa, pembayaran, booking, dan integrasi lain.' },
        { title: 'Siap berkembang', text: 'Struktur yang mudah ditambah fitur berikutnya.' },
      ],
    },
    audiences: [
      { icon: 'building', title: 'Perusahaan menengah', text: 'Website korporat dengan kebutuhan konten dan fitur lebih lengkap.' },
      { icon: 'sparkle', title: 'Bisnis dengan fitur khusus', text: 'Booking, kalkulator harga, member area, atau alur khusus lainnya.' },
      { icon: 'globe', title: 'Website multi bahasa', text: 'Menjangkau klien dan mitra internasional.' },
      { icon: 'cart', title: 'Integrasi pembayaran', text: 'Pembayaran online melalui payment gateway.' },
    ],
    structureTitle: 'Struktur disusun mengikuti alur bisnis, bukan sebaliknya.',
    structure: ['Analisis kebutuhan', 'Peta halaman', 'Desain khusus', 'Fitur custom', 'Integrasi', 'Pengujian', 'Peluncuran'],
    portfolioCategories: ['Website Custom', 'Company Profile'],
    ctaTitle: 'Rancang website yang mengikuti cara bisnis Anda bekerja.',
  },
  'jasa-website-aplikasi': {
    heroIntro:
      'Aplikasi web custom untuk operasional perusahaan, seperti absensi karyawan, POS kasir, manajemen stok, keuangan, klinik, LMS sekolah, hingga booking, yang dapat diakses dari browser.',
    heroPoints: ['Sesuai alur kerja', 'Akses multi pengguna', 'Bisa dikembangkan'],
    mock: { label: 'Web application', headline: 'Sistem internal yang rapi dan mudah dipakai tim.', tag: 'Dashboard · Data · Laporan' },
    about: {
      title: 'Sistem berbasis web yang dibangun mengikuti proses kerja perusahaan.',
      text: 'Aplikasi web membantu merapikan pekerjaan yang sebelumnya manual atau tersebar di banyak file. Fitur dirancang dari alur kerja nyata tim Anda dan dapat dikembangkan bertahap.',
      points: [
        { title: 'Proses lebih rapi', text: 'Data terpusat dan alur kerja terdokumentasi.' },
        { title: 'Hak akses pengguna', text: 'Peran admin, staf, dan manajer dipisahkan.' },
        { title: 'Laporan otomatis', text: 'Rekap data dan laporan siap diunduh.' },
      ],
    },
    audiences: [
      { icon: 'user', title: 'Aplikasi absensi karyawan', text: 'Kehadiran, jam kerja, dan rekap absensi karyawan.' },
      { icon: 'cart', title: 'Aplikasi POS kasir', text: 'Transaksi penjualan dan laporan kasir harian.' },
      { icon: 'layers', title: 'Aplikasi manajemen stok', text: 'Stok masuk, keluar, dan sisa barang.' },
      { icon: 'chart', title: 'Aplikasi pencatatan keuangan', text: 'Pemasukan, pengeluaran, dan laporan keuangan.' },
      { icon: 'heart', title: 'Aplikasi klinik & RS', text: 'Pendaftaran pasien, rekam layanan, dan antrean.' },
      { icon: 'book', title: 'Aplikasi LMS sekolah', text: 'Materi, tugas, ujian online, dan administrasi siswa.' },
      { icon: 'globe', title: 'Aplikasi tracking logistik', text: 'Status dan riwayat pengiriman barang.' },
      { icon: 'building', title: 'Aplikasi booking hotel', text: 'Ketersediaan kamar dan pemesanan tamu.' },
    ],
    structureTitle: 'Modul aplikasi disusun dari kebutuhan operasional.',
    structure: ['Analisis proses', 'Rancangan modul', 'Dashboard', 'Manajemen data', 'Hak akses', 'Laporan', 'Pelatihan'],
    portfolioCategories: ['Website Aplikasi', 'Website Custom'],
    ctaTitle: 'Rapikan operasional perusahaan dengan aplikasi web sendiri.',
  },
};
