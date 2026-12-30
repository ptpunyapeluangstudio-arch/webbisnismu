/**
 * Area layanan. Setiap kota dengan `published: true` otomatis mendapat
 * halaman /jasa-pembuatan-website-<kota>/ dan masuk sitemap.
 *
 * PENTING untuk SEO: setiap kota harus punya isi yang benar-benar khas
 * (sektor usaha lokal, layanan yang paling relevan, cara bertemu, FAQ).
 * Jangan menambah kota hanya dengan mengganti nama kota.
 *
 * Gambaran ekonomi tiap kota ditulis secara umum dan perlu dicek ulang.
 * Jangan menulis "klien kami di <kota>" kecuali memang ada kliennya.
 */
import type Icon from '@/components/Icon.astro';

type IconName = Parameters<typeof Icon>[0]['name'];

export type ServiceSlug =
  | 'jasa-website-company-profile'
  | 'jasa-website-landing-page'
  | 'jasa-website-toko-online'
  | 'jasa-website-tour-travel'
  | 'jasa-website-portal-berita'
  | 'jasa-website-custom'
  | 'jasa-website-aplikasi';

export interface Area {
  slug: string;
  /** Nama pendek yang dipakai di judul, mis. "Solo". */
  city: string;
  /** Nama resmi bila berbeda, mis. "Surakarta". */
  officialName?: string;
  /** Kawasan, untuk pengelompokan di halaman daftar area. */
  region: 'Solo Raya' | 'Jogja & Jawa Tengah';
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  /** Paragraf pembuka di hero. */
  lead: string;
  /** Sektor usaha yang banyak di kota ini (chip). */
  sectors: string[];
  /** Dua paragraf "tentang" khusus kota. */
  intro: [string, string];
  /** Tiga layanan yang paling relevan, dengan alasan khas kota. */
  focus: { slug: ServiceSlug; text: string }[];
  highlights: { icon: IconName; title: string; text: string }[];
  faqs: { q: string; a: string }[];
  /** Slug kota sekitar untuk tautan internal. */
  nearby: string[];
  /** Panduan opsional: kebutuhan website per sektor khas kota + tips SEO lokal. */
  guide?: {
    intro: string;
    items: { icon: IconName; title: string; text: string }[];
    tips: string[];
  };
}

const slugOf = (name: string) => `jasa-pembuatan-website-${name.toLowerCase().replace(/\s+/g, '-')}`;

/** Kalimat cara bertemu, dibedakan untuk Solo Raya dan kota lain. */
const meetSoloRaya =
  'Konsultasi bisa lewat WhatsApp, telepon, atau Zoom. Bila ingin bertemu langsung, kantor kami di Karangmalang, Sragen, masih satu kawasan Solo Raya dan bisa dikunjungi dengan janji temu.';
const meetOnline =
  'Seluruh proses, mulai dari konsultasi, preview desain, revisi, hingga serah terima, bisa dilakukan online lewat WhatsApp, telepon, atau Zoom. Bila ingin bertemu, kantor kami di Sragen terbuka dengan janji temu.';

export const areas: Area[] = [
  {
    slug: slugOf('Sragen'),
    city: 'Sragen',
    region: 'Solo Raya',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Sragen Profesional | WebBisnismu',
    seoDescription:
      'Jasa website Sragen dari tim yang berkantor di Karangmalang. Bisa ketemu langsung untuk company profile, toko online, website custom, dan aplikasi web.',
    lead: 'Tim kami berkantor di Karangmalang, Sragen. Perusahaan, instansi, dan pelaku usaha di Sragen bisa berdiskusi langsung dengan orang yang mengerjakan websitenya.',
    sectors: ['Perdagangan & distribusi', 'Pertanian & hasil bumi', 'Industri kecil', 'Pendidikan', 'Wisata Sangiran'],
    intro: [
      'WebBisnismu berkantor di Perum. Marison Regency, Plosokerep, Kecamatan Karangmalang, Sragen. Bagi bisnis di Sragen, artinya brief, pengumpulan materi, hingga pelatihan pengelolaan website bisa dilakukan tatap muka, tidak hanya lewat chat.',
      'Kami melayani pembuatan website company profile, toko online, website custom, hingga aplikasi web untuk usaha di seluruh Kabupaten Sragen, dari pusat kota hingga kecamatan di sekitarnya.',
    ],
    focus: [
      { slug: 'jasa-website-company-profile', text: 'Untuk CV, PT, distributor, dan instansi di Sragen yang ingin tampil kredibel saat dicari calon mitra dan pelanggan di Google.' },
      { slug: 'jasa-website-toko-online', text: 'Untuk produsen dan pedagang hasil bumi atau produk olahan Sragen yang ingin menerima pesanan dari luar kota tanpa bergantung pada marketplace.' },
      { slug: 'jasa-website-aplikasi', text: 'Untuk usaha yang butuh sistem sendiri, seperti absensi karyawan, POS kasir, atau pencatatan stok gudang, dengan pendampingan langsung dari kantor kami.' },
    ],
    highlights: [
      { icon: 'pin', title: 'Kantor di Sragen', text: 'Konsultasi tatap muka di Karangmalang bisa dijadwalkan sesuai waktu Anda.' },
      { icon: 'user', title: 'Pendampingan Langsung', text: 'Pelatihan mengelola dashboard website bisa dilakukan bersama tim Anda di tempat.' },
      { icon: 'shield', title: 'Badan Usaha Resmi', text: 'Dikerjakan oleh PT Punya Peluang Studio, lengkap dengan kesepakatan kerja dan invoice resmi.' },
    ],
    faqs: [
      { q: 'Di mana lokasi kantor WebBisnismu di Sragen?', a: 'Perum. Marison Regency, Kedung Miri, Plosokerep, Kec. Karangmalang, Kabupaten Sragen, Jawa Tengah 57222.' },
      { q: 'Apakah bisa konsultasi langsung di kantor?', a: 'Bisa. Hubungi kami lewat WhatsApp terlebih dahulu untuk menjadwalkan pertemuan.' },
      { q: 'Apakah materi website bisa diserahkan langsung?', a: 'Bisa. Logo, foto produk, dan dokumen profil perusahaan bisa diserahkan saat bertemu di kantor atau dikirim lewat WhatsApp dan email.' },
    ],
    nearby: [slugOf('Karanganyar'), slugOf('Solo'), slugOf('Boyolali')],
  },
  {
    slug: slugOf('Solo'),
    city: 'Solo',
    officialName: 'Surakarta',
    region: 'Solo Raya',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Solo (Surakarta) | WebBisnismu',
    seoDescription:
      'Jasa website Solo untuk perusahaan, usaha batik, kuliner, dan jasa. Company profile, toko online, dan website custom. Konsultasi gratis, mulai Rp500 ribu.',
    lead: 'Solo adalah pusat perdagangan Solo Raya. Website membantu perusahaan, usaha batik, kuliner, dan jasa di Surakarta tampil profesional di depan pembeli dari dalam maupun luar kota.',
    sectors: ['Batik & tekstil', 'Kuliner', 'Perdagangan', 'Jasa & konsultan', 'Pariwisata budaya'],
    intro: [
      'Persaingan usaha di Solo ketat: banyak toko, brand, dan penyedia jasa menawarkan produk serupa. Website yang tertata membuat bisnis Anda lebih mudah dibedakan dan dipercaya, terutama oleh pembeli grosir dan mitra dari luar daerah.',
      meetSoloRaya,
    ],
    focus: [
      { slug: 'jasa-website-toko-online', text: 'Untuk usaha batik, fesyen, dan oleh-oleh Solo yang ingin menampilkan katalog lengkap dan menerima pesanan langsung, termasuk dari reseller.' },
      { slug: 'jasa-website-company-profile', text: 'Untuk perusahaan, kantor konsultan, dan penyedia jasa di Solo yang perlu profil resmi saat mengikuti tender atau menawarkan kerja sama.' },
      { slug: 'jasa-website-landing-page', text: 'Untuk usaha kuliner, event, dan promo musiman yang butuh satu halaman cepat untuk iklan Google atau media sosial.' },
    ],
    highlights: [
      { icon: 'cart', title: 'Siap Jualan Online', text: 'Katalog produk, varian, dan tombol pesan WhatsApp yang memudahkan pembeli grosir maupun eceran.' },
      { icon: 'pin', title: 'Masih Satu Solo Raya', text: 'Kantor kami di Sragen bisa dikunjungi bila Anda ingin berdiskusi tatap muka.' },
      { icon: 'search', title: 'Mudah Ditemukan', text: 'Struktur halaman ramah SEO agar bisnis Anda muncul saat orang mencari layanan di Solo.' },
    ],
    faqs: [
      { q: 'Apakah WebBisnismu melayani pembuatan website di Solo?', a: 'Ya. Kami melayani perusahaan dan pelaku usaha di Kota Surakarta dan sekitarnya. Konsultasi bisa online, dan kantor kami di Sragen bisa dikunjungi dengan janji temu.' },
      { q: 'Bisakah website toko online menampilkan harga grosir dan eceran?', a: 'Bisa. Harga bertingkat, minimal pemesanan, dan informasi untuk reseller dapat disiapkan sesuai cara jualan Anda.' },
      { q: 'Berapa harga website company profile untuk perusahaan di Solo?', a: 'Paket company profile mulai Rp1.000.000, sudah termasuk domain dan hosting tahun pertama.' },
    ],
    nearby: [slugOf('Sukoharjo'), slugOf('Karanganyar'), slugOf('Boyolali')],
  },
  {
    slug: slugOf('Klaten'),
    city: 'Klaten',
    region: 'Solo Raya',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Klaten Mulai Rp500rb | WebBisnismu',
    seoDescription:
      'Jasa pembuatan website Klaten untuk UMKM, produsen, dan perusahaan: katalog produk, company profile, toko online. Mulai Rp500rb, free domain & hosting.',
    lead: 'Klaten punya banyak sentra produksi, dari kerajinan, tenun, hingga olahan pangan. Website membantu produsen dan perusahaan di Klaten menjangkau pembeli di luar daerah.',
    sectors: ['Kerajinan & gerabah', 'Tenun & konveksi', 'Olahan pangan', 'Pertanian', 'Wisata umbul & desa'],
    intro: [
      'Banyak usaha di Klaten sudah punya produk bagus, tetapi informasinya hanya tersebar di media sosial. Website memberi satu alamat resmi untuk katalog, profil usaha, dan kontak, sehingga pembeli dan mitra dari luar kota lebih yakin untuk menghubungi Anda.',
      meetSoloRaya,
    ],
    focus: [
      { slug: 'jasa-website-toko-online', text: 'Untuk sentra kerajinan, tenun, dan olahan pangan Klaten yang ingin menampilkan katalog lengkap dan menerima pesanan partai maupun satuan.' },
      { slug: 'jasa-website-company-profile', text: 'Untuk CV, perusahaan, dan pabrik di Klaten yang perlu profil resmi saat menawarkan kerja sama atau mengikuti pengadaan.' },
      { slug: 'jasa-website-landing-page', text: 'Untuk usaha wisata desa, umbul, dan kuliner yang ingin satu halaman promosi lengkap dengan peta dan tombol reservasi.' },
    ],
    highlights: [
      { icon: 'layout', title: 'Katalog Produk Rapi', text: 'Foto, ukuran, bahan, dan harga tersusun jelas sehingga pembeli tidak perlu bertanya satu per satu.' },
      { icon: 'globe', title: 'Jangkau Pembeli Luar Kota', text: 'Website memudahkan produk Klaten ditemukan pembeli dan reseller dari kota lain.' },
      { icon: 'pin', title: 'Dekat dengan Kantor Kami', text: 'Masih satu kawasan Solo Raya, pertemuan di kantor Sragen bisa dijadwalkan.' },
    ],
    faqs: [
      { q: 'Apakah ada jasa pembuatan website untuk UMKM di Klaten?', a: 'Ada. Untuk UMKM, paket landing page mulai Rp500.000 dan company profile mulai Rp1.000.000, sudah termasuk domain dan hosting tahun pertama.' },
      { q: 'Apakah website bisa menampilkan katalog produk tanpa fitur keranjang?', a: 'Bisa. Katalog dapat dibuat dengan tombol pesan langsung ke WhatsApp, cocok untuk produk yang harganya perlu dikonfirmasi.' },
      { q: 'Berapa lama pembuatan website untuk usaha di Klaten?', a: 'Landing page dan company profile umumnya selesai 3–5 hari kerja setelah materi lengkap dan DP 50% diterima. Website custom dan toko online mengikuti jumlah halaman dan fitur.' },
      { q: 'Apakah website bisa muncul saat orang mencari produk atau jasa di Klaten?', a: 'Setiap website kami siapkan dengan setting SEO dasar: judul dan deskripsi halaman, struktur heading, sitemap, kecepatan, dan tampilan mobile, termasuk penyebutan lokasi usaha. Peringkat di Google tetap bergantung pada persaingan kata kunci dan konten, sehingga tidak ada yang bisa menjamin posisi tertentu.' },
      { q: 'Bagaimana proses konsultasi untuk bisnis di Klaten?', a: 'Hubungi kami lewat WhatsApp untuk konsultasi online. Bila ingin bertemu, kantor kami di Sragen bisa dikunjungi dengan janji temu.' },
    ],
    nearby: [slugOf('Solo'), slugOf('Boyolali'), slugOf('Jogja')],
    guide: {
      intro: 'Setiap jenis usaha di Klaten membutuhkan isi website yang berbeda. Berikut gambaran kebutuhan yang paling sering muncul untuk sektor-sektor khas Klaten.',
      items: [
        { icon: 'layers', title: 'Gerabah & kerajinan (Bayat dan sekitarnya)', text: 'Katalog foto produk dari beberapa sudut, ukuran, bahan, minimal pemesanan, dan informasi untuk reseller atau pembeli partai dari luar kota.' },
        { icon: 'layout', title: 'Tenun lurik & konveksi', text: 'Galeri motif dan warna, harga satuan dan partai, serta tombol pesan custom ke WhatsApp untuk seragam, souvenir, atau kain meteran.' },
        { icon: 'building', title: 'Pengecoran logam & industri (Ceper dan sekitarnya)', text: 'Company profile dengan daftar produk, kapasitas produksi, legalitas, dan contoh pekerjaan, yang dibutuhkan saat menawarkan kerja sama B2B atau mengikuti pengadaan.' },
        { icon: 'pin', title: 'Wisata air & desa wisata', text: 'Landing page berisi fasilitas, jam buka, peta lokasi, galeri, dan tombol reservasi rombongan, cocok untuk umbul, desa wisata, dan homestay.' },
        { icon: 'cart', title: 'Olahan pangan, beras & kuliner', text: 'Katalog produk dengan izin edar atau sertifikasi yang dimiliki, varian kemasan, dan cara pemesanan, untuk menjangkau toko, kantor, dan pembeli oleh-oleh.' },
      ],
      tips: [
        'Tulis alamat lengkap sampai kecamatan dan desa, sama persis dengan yang ada di Google Business Profile.',
        'Sebutkan produk atau jasa utama bersama kata "Klaten" di judul halaman, misalnya "Gerabah Bayat Klaten" atau "Konveksi Seragam Klaten".',
        'Gunakan foto asli produk, tempat usaha, dan proses produksi, bukan foto stok.',
        'Tautkan website ke Google Business Profile, Instagram, dan marketplace agar semuanya saling menguatkan.',
        'Minta pelanggan menulis ulasan di Google, lalu tampilkan sebagian di website.',
      ],
    },
  },
  {
    slug: slugOf('Karanganyar'),
    city: 'Karanganyar',
    region: 'Solo Raya',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Karanganyar | WebBisnismu',
    seoDescription:
      'Jasa website Karanganyar untuk perusahaan, pabrik, dan usaha wisata Tawangmangu. Company profile, website wisata, dan aplikasi web. Mulai Rp500 ribu.',
    lead: 'Dari kawasan industri hingga wisata Tawangmangu, bisnis di Karanganyar beragam. Kami membantu perusahaan dan pelaku wisata Karanganyar punya website yang jelas dan mudah dihubungi.',
    sectors: ['Industri & pabrik', 'Wisata pegunungan', 'Penginapan & villa', 'Perkebunan', 'Pendidikan'],
    intro: [
      'Perusahaan di Karanganyar membutuhkan profil yang meyakinkan untuk calon mitra dan pembeli, sedangkan usaha wisata di lereng Lawu membutuhkan halaman yang memudahkan tamu memesan. Keduanya kami tangani dengan struktur website yang berbeda sesuai tujuannya.',
      meetSoloRaya,
    ],
    focus: [
      { slug: 'jasa-website-company-profile', text: 'Untuk pabrik dan perusahaan di Karanganyar yang perlu menampilkan kapasitas produksi, sertifikasi, dan kontak resmi bagi calon mitra.' },
      { slug: 'jasa-website-tour-travel', text: 'Untuk villa, penginapan, dan penyedia paket wisata Tawangmangu yang ingin menampilkan fasilitas dan menerima reservasi.' },
      { slug: 'jasa-website-aplikasi', text: 'Untuk perusahaan dengan banyak karyawan yang butuh sistem absensi atau pencatatan internal berbasis web.' },
    ],
    highlights: [
      { icon: 'building', title: 'Profil Industri yang Kredibel', text: 'Halaman kapasitas, produk, dan legalitas tersusun untuk kebutuhan B2B.' },
      { icon: 'plane', title: 'Siap untuk Usaha Wisata', text: 'Galeri, daftar fasilitas, dan tombol reservasi untuk villa dan paket wisata.' },
      { icon: 'pin', title: 'Bertetangga dengan Sragen', text: 'Kantor kami di Sragen dekat untuk pertemuan tatap muka sesuai janji.' },
    ],
    faqs: [
      { q: 'Apakah bisa membuat website untuk villa di Tawangmangu?', a: 'Bisa. Website dapat menampilkan tipe kamar, fasilitas, galeri foto, lokasi, dan tombol reservasi lewat WhatsApp.' },
      { q: 'Apakah perusahaan di Karanganyar bisa memesan website dengan invoice resmi?', a: 'Bisa. Pekerjaan dikerjakan oleh PT Punya Peluang Studio dengan kesepakatan kerja dan invoice resmi.' },
      { q: 'Berapa lama pembuatan website company profile?', a: 'Biasanya 3–5 hari kerja setelah materi lengkap dan detail disepakati.' },
    ],
    nearby: [slugOf('Sragen'), slugOf('Solo'), slugOf('Wonogiri')],
  },
  {
    slug: slugOf('Sukoharjo'),
    city: 'Sukoharjo',
    region: 'Solo Raya',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Sukoharjo | WebBisnismu',
    seoDescription:
      'Jasa website Sukoharjo untuk perusahaan, eksportir mebel dan rotan, serta bisnis di Solo Baru. Company profile multi bahasa dan toko online. Konsultasi gratis.',
    lead: 'Sukoharjo dikenal dengan industri tekstil, mebel, dan rotan, serta kawasan bisnis Solo Baru. Website membantu perusahaan di Sukoharjo tampil siap bersaing, termasuk di pasar luar negeri.',
    sectors: ['Tekstil & garmen', 'Mebel & rotan', 'Kawasan bisnis Solo Baru', 'Properti', 'Pendidikan'],
    intro: [
      'Banyak usaha mebel dan kerajinan di Sukoharjo melayani pembeli dari luar negeri. Bagi mereka, website bukan sekadar pelengkap, melainkan tempat pertama calon buyer menilai kualitas produk dan keseriusan perusahaan.',
      meetSoloRaya,
    ],
    focus: [
      { slug: 'jasa-website-company-profile', text: 'Untuk produsen mebel, rotan, dan tekstil di Sukoharjo yang butuh profil perusahaan berbahasa Inggris untuk calon buyer luar negeri.' },
      { slug: 'jasa-website-toko-online', text: 'Untuk toko dan brand di Solo Baru yang ingin katalog produk sendiri dengan pemesanan langsung.' },
      { slug: 'jasa-website-custom', text: 'Untuk pengembang properti dan perusahaan jasa yang butuh halaman dan fitur khusus, seperti daftar unit atau formulir pengajuan.' },
    ],
    highlights: [
      { icon: 'globe', title: 'Multi Bahasa', text: 'Konten Indonesia dan Inggris untuk perusahaan yang melayani buyer internasional.' },
      { icon: 'layout', title: 'Katalog Produk Detail', text: 'Ukuran, material, dan finishing ditampilkan rapi seperti katalog cetak.' },
      { icon: 'pin', title: 'Satu Kawasan Solo Raya', text: 'Pertemuan di kantor kami di Sragen bisa dijadwalkan sesuai janji.' },
    ],
    faqs: [
      { q: 'Bisakah website dibuat dalam bahasa Inggris untuk buyer luar negeri?', a: 'Bisa. Website company profile dapat dibuat multi bahasa, misalnya Indonesia dan Inggris.' },
      { q: 'Apakah bisa menampilkan katalog mebel dengan banyak foto?', a: 'Bisa. Gambar dioptimalkan otomatis agar website tetap cepat walau memuat banyak foto produk.' },
      { q: 'Apakah melayani bisnis di Solo Baru?', a: 'Ya. Kami melayani seluruh Kabupaten Sukoharjo, termasuk kawasan Solo Baru dan Kartasura.' },
    ],
    nearby: [slugOf('Solo'), slugOf('Klaten'), slugOf('Wonogiri')],
  },
  {
    slug: slugOf('Wonogiri'),
    city: 'Wonogiri',
    region: 'Solo Raya',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Wonogiri | WebBisnismu',
    seoDescription:
      'Jasa website Wonogiri untuk usaha lokal, produk khas, dan wisata. Toko online, landing page, dan company profile yang mudah dikelola. Mulai Rp500 ribu.',
    lead: 'Banyak usaha asal Wonogiri punya pelanggan hingga ke kota-kota besar. Website membantu usaha di Wonogiri menjangkau mereka dengan lebih mudah dan terpercaya.',
    sectors: ['Produk khas & oleh-oleh', 'Pertanian', 'Wisata alam', 'Transportasi & ekspedisi', 'Perdagangan'],
    intro: [
      'Jarak bukan lagi hambatan untuk berjualan. Dengan website, produk khas dan jasa dari Wonogiri bisa dipesan oleh pelanggan di luar kota, termasuk jaringan perantau yang selama ini menjadi pembeli setia.',
      meetSoloRaya,
    ],
    focus: [
      { slug: 'jasa-website-toko-online', text: 'Untuk produsen makanan, kerajinan, dan produk khas Wonogiri yang ingin menerima pesanan dari luar kota.' },
      { slug: 'jasa-website-landing-page', text: 'Untuk usaha wisata, travel, dan jasa yang butuh halaman promosi cepat dengan tombol WhatsApp.' },
      { slug: 'jasa-website-company-profile', text: 'Untuk koperasi, CV, dan perusahaan transportasi yang perlu profil resmi dan kontak yang jelas.' },
    ],
    highlights: [
      { icon: 'send', title: 'Jangkau Pelanggan Jauh', text: 'Pesanan dari luar kota masuk langsung lewat website dan WhatsApp.' },
      { icon: 'page', title: 'Mulai dari yang Sederhana', text: 'Landing page mulai Rp500 ribu untuk usaha yang baru memulai online.' },
      { icon: 'chat', title: 'Konsultasi Online', text: 'Seluruh proses bisa berjalan lewat WhatsApp tanpa harus bepergian.' },
    ],
    faqs: [
      { q: 'Apakah usaha kecil di Wonogiri bisa membuat website?', a: 'Bisa. Paket landing page mulai Rp500.000 cocok untuk usaha yang baru memulai, sudah termasuk domain dan hosting tahun pertama.' },
      { q: 'Apakah harus bertemu langsung untuk membuat website?', a: 'Tidak harus. Konsultasi, preview desain, dan revisi bisa dilakukan online. Pertemuan di kantor Sragen tetap bisa dijadwalkan bila diperlukan.' },
      { q: 'Bisakah pelanggan memesan langsung lewat website?', a: 'Bisa. Tombol pesan dapat diarahkan ke WhatsApp dengan pesan otomatis berisi nama produk.' },
    ],
    nearby: [slugOf('Sukoharjo'), slugOf('Karanganyar'), slugOf('Solo')],
  },
  {
    slug: slugOf('Boyolali'),
    city: 'Boyolali',
    region: 'Solo Raya',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Boyolali | WebBisnismu',
    seoDescription:
      'Jasa website Boyolali untuk usaha susu dan peternakan, pabrik, dan bisnis lokal. Company profile, toko online, dan aplikasi web. Konsultasi gratis via WhatsApp.',
    lead: 'Boyolali dikenal sebagai Kota Susu, dengan usaha peternakan, olahan susu, hingga industri garmen. Kami membantu bisnis di Boyolali punya website yang mendukung penjualan dan kerja sama.',
    sectors: ['Peternakan & olahan susu', 'Industri garmen', 'Pertanian sayur', 'Kuliner', 'Logistik'],
    intro: [
      'Usaha olahan susu dan pangan di Boyolali bisa menjangkau toko dan reseller di banyak kota bila informasinya mudah ditemukan. Sementara itu, pabrik dan perusahaan membutuhkan profil resmi untuk calon mitra dan pencari kerja.',
      meetSoloRaya,
    ],
    focus: [
      { slug: 'jasa-website-toko-online', text: 'Untuk produsen olahan susu, makanan, dan hasil pertanian Boyolali yang ingin melayani reseller dan pembeli langsung.' },
      { slug: 'jasa-website-company-profile', text: 'Untuk pabrik, koperasi, dan perusahaan di Boyolali yang perlu profil, produk, dan informasi kontak yang jelas.' },
      { slug: 'jasa-website-aplikasi', text: 'Untuk usaha yang ingin mencatat setoran, stok, atau penjualan harian dengan sistem berbasis web.' },
    ],
    highlights: [
      { icon: 'cart', title: 'Katalog untuk Reseller', text: 'Informasi produk, kemasan, dan cara menjadi reseller dalam satu halaman.' },
      { icon: 'code', title: 'Sistem Sesuai Kebutuhan', text: 'Aplikasi web untuk pencatatan stok, setoran, atau absensi karyawan.' },
      { icon: 'pin', title: 'Masih Solo Raya', text: 'Kantor kami di Sragen bisa dikunjungi untuk diskusi tatap muka.' },
    ],
    faqs: [
      { q: 'Bisakah dibuatkan sistem pencatatan setoran atau stok?', a: 'Bisa, melalui layanan aplikasi web custom. Lingkup fitur disusun bersama sesuai alur kerja usaha Anda.' },
      { q: 'Apakah website bisa menampilkan informasi untuk reseller?', a: 'Bisa. Halaman khusus reseller dapat memuat syarat, harga, dan tombol pendaftaran lewat WhatsApp.' },
      { q: 'Berapa harga website untuk usaha di Boyolali?', a: 'Mulai Rp500.000 untuk landing page, Rp1.000.000 untuk company profile, dan Rp5.000.000 untuk aplikasi web custom.' },
    ],
    nearby: [slugOf('Solo'), slugOf('Salatiga'), slugOf('Klaten')],
  },
  {
    slug: slugOf('Jogja'),
    city: 'Jogja',
    officialName: 'Yogyakarta',
    region: 'Jogja & Jawa Tengah',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Jogja (Yogyakarta) | WebBisnismu',
    seoDescription:
      'Jasa website Jogja untuk bisnis wisata, pendidikan, kerajinan, dan startup. Company profile, website travel, dan aplikasi web. Konsultasi gratis, mulai Rp500 ribu.',
    lead: 'Jogja adalah kota wisata, pendidikan, dan industri kreatif. Kami membantu bisnis di Yogyakarta membangun website yang menarik bagi wisatawan, mahasiswa, dan pembeli dari seluruh Indonesia.',
    sectors: ['Pariwisata & penginapan', 'Pendidikan & kursus', 'Kerajinan & ekonomi kreatif', 'Kuliner', 'Startup & jasa digital'],
    intro: [
      'Calon pelanggan bisnis di Jogja banyak datang dari luar kota: wisatawan, mahasiswa, dan orang tua yang mencari tempat kursus. Mereka mengenal bisnis Anda lewat pencarian Google, sehingga website yang jelas dan meyakinkan sangat menentukan.',
      meetOnline,
    ],
    focus: [
      { slug: 'jasa-website-tour-travel', text: 'Untuk agen wisata, rental, dan penginapan di Jogja yang ingin menampilkan paket, harga, dan menerima reservasi.' },
      { slug: 'jasa-website-aplikasi', text: 'Untuk lembaga kursus dan pendidikan yang butuh pendaftaran online, data siswa, atau kelas berbasis web.' },
      { slug: 'jasa-website-toko-online', text: 'Untuk perajin dan brand kreatif Jogja yang ingin menjual produk ke pembeli di seluruh Indonesia.' },
    ],
    highlights: [
      { icon: 'plane', title: 'Siap untuk Wisatawan', text: 'Paket wisata, galeri, dan tombol reservasi yang mudah dipakai dari ponsel.' },
      { icon: 'book', title: 'Pengalaman di Sektor Pendidikan', text: 'Kami telah mengerjakan website aplikasi untuk lembaga pendidikan seperti Edugama Academy.' },
      { icon: 'chat', title: 'Proses Online yang Jelas', text: 'Konsultasi, preview, dan revisi berjalan lewat WhatsApp dan Zoom.' },
    ],
    faqs: [
      { q: 'Apakah WebBisnismu melayani pembuatan website di Jogja?', a: 'Ya. Kami melayani bisnis di Kota Yogyakarta, Sleman, Bantul, dan sekitarnya. Seluruh proses bisa dilakukan online.' },
      { q: 'Bisakah dibuatkan website pendaftaran kursus online?', a: 'Bisa, melalui layanan website aplikasi. Fitur seperti formulir pendaftaran, data siswa, dan pembayaran disusun sesuai kebutuhan.' },
      { q: 'Apakah website travel bisa menampilkan banyak paket wisata?', a: 'Bisa. Setiap paket dapat memiliki halaman sendiri berisi itinerary, harga, dan tombol pemesanan.' },
    ],
    nearby: [slugOf('Magelang'), slugOf('Klaten'), slugOf('Kebumen')],
  },
  {
    slug: slugOf('Magelang'),
    city: 'Magelang',
    region: 'Jogja & Jawa Tengah',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Magelang | WebBisnismu',
    seoDescription:
      'Jasa website Magelang untuk homestay, wisata sekitar Borobudur, dan usaha lokal. Website travel, landing page, dan company profile multi bahasa.',
    lead: 'Kawasan Borobudur membuat Magelang selalu dikunjungi wisatawan dalam dan luar negeri. Website membantu homestay, pemandu, dan usaha lokal Magelang menerima tamu langsung.',
    sectors: ['Homestay & penginapan', 'Wisata Borobudur', 'Agrowisata & kopi', 'Kerajinan', 'Kuliner'],
    intro: [
      'Wisatawan biasanya merencanakan perjalanan jauh hari dan membandingkan beberapa pilihan. Website sendiri membuat homestay dan penyedia paket wisata di Magelang tidak sepenuhnya bergantung pada platform pemesanan, sekaligus menampilkan cerita dan keunikan tempat Anda.',
      meetOnline,
    ],
    focus: [
      { slug: 'jasa-website-tour-travel', text: 'Untuk homestay, pemandu, dan penyedia paket wisata sekitar Borobudur yang ingin menerima reservasi langsung.' },
      { slug: 'jasa-website-landing-page', text: 'Untuk agrowisata, kafe, dan usaha kuliner yang butuh satu halaman promosi lengkap dengan lokasi dan jam buka.' },
      { slug: 'jasa-website-company-profile', text: 'Untuk perusahaan, sekolah, dan instansi di Magelang yang perlu profil resmi dan informasi yang selalu terbarui.' },
    ],
    highlights: [
      { icon: 'globe', title: 'Bahasa Inggris untuk Turis', text: 'Konten multi bahasa agar wisatawan mancanegara memahami penawaran Anda.' },
      { icon: 'heart', title: 'Tampilkan Keunikan Tempat', text: 'Galeri dan cerita yang membuat tamu memilih tempat Anda dibanding yang lain.' },
      { icon: 'chat', title: 'Reservasi via WhatsApp', text: 'Tamu bisa langsung bertanya ketersediaan dan memesan dari ponsel.' },
    ],
    faqs: [
      { q: 'Apakah bisa membuat website homestay dekat Borobudur?', a: 'Bisa. Website dapat menampilkan tipe kamar, fasilitas, galeri, peta lokasi, dan tombol reservasi.' },
      { q: 'Apakah website bisa dua bahasa?', a: 'Bisa. Konten dapat disiapkan dalam bahasa Indonesia dan Inggris.' },
      { q: 'Bagaimana proses pembuatan website untuk bisnis di Magelang?', a: 'Seluruh proses bisa dilakukan online: konsultasi, preview desain, pengembangan, revisi, hingga website online.' },
    ],
    nearby: [slugOf('Jogja'), slugOf('Salatiga'), slugOf('Semarang')],
  },
  {
    slug: slugOf('Salatiga'),
    city: 'Salatiga',
    region: 'Jogja & Jawa Tengah',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Salatiga | WebBisnismu',
    seoDescription:
      'Jasa website Salatiga untuk lembaga pendidikan, kos, kuliner, dan usaha jasa. Company profile, landing page, dan aplikasi web. Konsultasi gratis via WhatsApp.',
    lead: 'Salatiga adalah kota pendidikan yang berada di jalur Semarang–Solo. Website membantu lembaga pendidikan, penyedia kos, kuliner, dan usaha jasa di Salatiga dikenal lebih luas.',
    sectors: ['Pendidikan', 'Kos & properti sewa', 'Kuliner', 'Jasa & kesehatan', 'Persinggahan Semarang–Solo'],
    intro: [
      'Mahasiswa dan keluarganya, pendatang, hingga pelintas jalur Semarang–Solo mencari informasi lewat ponsel. Website yang cepat dan jelas membantu usaha di Salatiga muncul saat mereka mencari tempat tinggal, makan, atau layanan.',
      meetOnline,
    ],
    focus: [
      { slug: 'jasa-website-company-profile', text: 'Untuk sekolah, lembaga kursus, klinik, dan kantor jasa yang perlu informasi resmi dan mudah dipercaya.' },
      { slug: 'jasa-website-landing-page', text: 'Untuk kos, kuliner, dan usaha jasa yang butuh halaman promosi dengan foto, harga, dan tombol WhatsApp.' },
      { slug: 'jasa-website-aplikasi', text: 'Untuk lembaga yang ingin mengelola pendaftaran, data siswa, atau jadwal secara online.' },
    ],
    highlights: [
      { icon: 'book', title: 'Cocok untuk Lembaga Pendidikan', text: 'Profil, program, dan formulir pendaftaran dalam satu website.' },
      { icon: 'search', title: 'Muncul Saat Dicari', text: 'Struktur SEO agar usaha Anda mudah ditemukan pendatang dan pelintas.' },
      { icon: 'chat', title: 'Proses Online', text: 'Konsultasi dan revisi berjalan lewat WhatsApp tanpa perlu bertemu.' },
    ],
    faqs: [
      { q: 'Bisakah dibuat website untuk kos atau properti sewa?', a: 'Bisa. Website dapat menampilkan tipe kamar, fasilitas, harga, foto, dan kontak pemilik.' },
      { q: 'Apakah sekolah di Salatiga bisa membuat website dengan pendaftaran online?', a: 'Bisa, melalui layanan website aplikasi atau website custom, sesuai fitur yang dibutuhkan.' },
      { q: 'Berapa lama website selesai?', a: 'Website company profile biasanya selesai 3–5 hari kerja setelah materi lengkap. Aplikasi mengikuti lingkup yang disepakati.' },
    ],
    nearby: [slugOf('Semarang'), slugOf('Boyolali'), slugOf('Magelang')],
  },
  {
    slug: slugOf('Semarang'),
    city: 'Semarang',
    region: 'Jogja & Jawa Tengah',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Semarang Perusahaan | WebBisnismu',
    seoDescription:
      'Jasa website Semarang untuk perusahaan, industri, distributor, dan logistik. Company profile, website custom, dan aplikasi web. Konsultasi gratis.',
    lead: 'Sebagai ibu kota Jawa Tengah, Semarang menjadi pusat industri, perdagangan, dan logistik. Kami membantu perusahaan di Semarang membangun website yang mendukung kerja sama B2B dan operasional.',
    sectors: ['Industri & manufaktur', 'Distribusi & perdagangan', 'Logistik & pelabuhan', 'Properti', 'Jasa profesional'],
    intro: [
      'Calon mitra dan klien korporat hampir selalu memeriksa website sebelum menjadwalkan pertemuan. Bagi perusahaan di Semarang, website yang tertata menunjukkan kapasitas, pengalaman, dan keseriusan sejak kesan pertama.',
      meetOnline,
    ],
    focus: [
      { slug: 'jasa-website-company-profile', text: 'Untuk perusahaan industri, distributor, dan logistik di Semarang yang perlu menampilkan kapasitas, layanan, dan legalitas.' },
      { slug: 'jasa-website-custom', text: 'Untuk perusahaan dengan kebutuhan khusus, seperti halaman produk teknis, multi cabang, atau integrasi formulir permintaan penawaran.' },
      { slug: 'jasa-website-aplikasi', text: 'Untuk tim operasional yang butuh sistem internal, seperti absensi, manajemen stok, atau pelacakan pekerjaan.' },
    ],
    highlights: [
      { icon: 'briefcase', title: 'Fokus Kebutuhan B2B', text: 'Struktur halaman untuk layanan, kapasitas, klien, dan permintaan penawaran.' },
      { icon: 'code', title: 'Bisa Dikembangkan', text: 'Website dan aplikasi disiapkan agar mudah ditambah fitur di tahap berikutnya.' },
      { icon: 'shield', title: 'Kontrak dan Invoice Resmi', text: 'Dikerjakan oleh PT Punya Peluang Studio sebagai badan usaha resmi.' },
    ],
    faqs: [
      { q: 'Apakah WebBisnismu melayani perusahaan di Semarang?', a: 'Ya. Seluruh proses bisa dilakukan online, dan pertemuan via Zoom dapat dijadwalkan untuk presentasi atau rapat kebutuhan.' },
      { q: 'Bisakah website menampilkan formulir permintaan penawaran?', a: 'Bisa. Formulir dapat disesuaikan dengan data yang Anda perlukan, misalnya jenis produk, jumlah, dan lokasi pengiriman.' },
      { q: 'Apakah bisa membuat sistem internal perusahaan?', a: 'Bisa, melalui layanan website aplikasi mulai Rp5.000.000. Lingkup fitur disusun bersama sesuai alur kerja.' },
    ],
    nearby: [slugOf('Salatiga'), slugOf('Pekalongan'), slugOf('Magelang')],
  },
  {
    slug: slugOf('Pekalongan'),
    city: 'Pekalongan',
    region: 'Jogja & Jawa Tengah',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Pekalongan | WebBisnismu',
    seoDescription:
      'Jasa website Pekalongan untuk produsen batik, konveksi, dan perdagangan. Toko online dengan katalog motif, company profile, dan landing page.',
    lead: 'Pekalongan dikenal sebagai Kota Batik. Kami membantu produsen batik, konveksi, dan pedagang di Pekalongan menampilkan koleksi secara profesional dan menerima pesanan langsung.',
    sectors: ['Batik', 'Konveksi & tekstil', 'Perdagangan grosir', 'Perikanan', 'Kuliner'],
    intro: [
      'Pembeli batik ingin melihat detail motif, bahan, dan ukuran sebelum memesan. Website dengan katalog yang rapi memberi kepercayaan lebih dibanding sekadar unggahan media sosial, terutama untuk pembeli grosir dan pemesan seragam.',
      meetOnline,
    ],
    focus: [
      { slug: 'jasa-website-toko-online', text: 'Untuk produsen dan toko batik Pekalongan yang ingin katalog motif, varian ukuran, dan pemesanan langsung.' },
      { slug: 'jasa-website-company-profile', text: 'Untuk konveksi dan produsen seragam yang perlu menampilkan kapasitas produksi dan portofolio pesanan.' },
      { slug: 'jasa-website-landing-page', text: 'Untuk koleksi baru, pre-order, atau promo musiman yang dipasarkan lewat iklan.' },
    ],
    highlights: [
      { icon: 'layout', title: 'Katalog Motif yang Rapi', text: 'Foto produk, motif, bahan, dan ukuran tersusun seperti katalog profesional.' },
      { icon: 'cart', title: 'Siap Pesanan Grosir', text: 'Informasi harga grosir, minimal order, dan pemesanan seragam.' },
      { icon: 'chat', title: 'Proses Online', text: 'Konsultasi hingga serah terima website bisa dilakukan lewat WhatsApp.' },
    ],
    faqs: [
      { q: 'Bisakah website menampilkan banyak motif batik?', a: 'Bisa. Produk dapat dikelompokkan per kategori, motif, atau koleksi, dan gambar dioptimalkan agar website tetap cepat.' },
      { q: 'Apakah bisa menerima pesanan seragam batik?', a: 'Bisa. Halaman khusus pemesanan seragam dapat memuat contoh, minimal order, dan formulir permintaan.' },
      { q: 'Berapa harga website toko online?', a: 'Harga toko online disesuaikan dengan jumlah produk dan fitur. Hubungi kami untuk konsultasi gratis.' },
    ],
    nearby: [slugOf('Tegal'), slugOf('Semarang'), slugOf('Kebumen')],
  },
  {
    slug: slugOf('Tegal'),
    city: 'Tegal',
    region: 'Jogja & Jawa Tengah',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Tegal untuk Industri | WebBisnismu',
    seoDescription:
      'Jasa website Tegal untuk industri logam, bengkel, distributor, dan kuliner. Company profile dengan katalog produk, toko online, dan landing page.',
    lead: 'Tegal dikenal dengan industri logam dan bengkel, perdagangan di jalur Pantura, serta kulinernya. Website membantu usaha di Tegal menjangkau pembeli dan mitra dari kota lain.',
    sectors: ['Industri logam & suku cadang', 'Bengkel & manufaktur', 'Perdagangan Pantura', 'Perikanan', 'Kuliner & teh'],
    intro: [
      'Pembeli komponen dan produk industri biasanya mencari pemasok lewat Google, lalu membandingkan beberapa penyedia. Website dengan katalog dan spesifikasi yang jelas membuat usaha di Tegal lebih mudah dipilih.',
      meetOnline,
    ],
    focus: [
      { slug: 'jasa-website-company-profile', text: 'Untuk industri logam, bengkel, dan manufaktur di Tegal yang perlu menampilkan produk, kapasitas, dan spesifikasi teknis.' },
      { slug: 'jasa-website-toko-online', text: 'Untuk distributor dan toko suku cadang yang ingin katalog produk lengkap dengan pemesanan langsung.' },
      { slug: 'jasa-website-landing-page', text: 'Untuk usaha kuliner dan jasa yang butuh satu halaman promosi untuk iklan dan media sosial.' },
    ],
    highlights: [
      { icon: 'file', title: 'Spesifikasi Produk Jelas', text: 'Ukuran, material, dan kegunaan produk ditampilkan rapi untuk pembeli teknis.' },
      { icon: 'search', title: 'Ditemukan Pembeli Baru', text: 'Halaman produk ramah SEO agar muncul saat pembeli mencari pemasok.' },
      { icon: 'chat', title: 'Proses Online', text: 'Konsultasi dan revisi berjalan lewat WhatsApp dan Zoom.' },
    ],
    faqs: [
      { q: 'Bisakah website menampilkan katalog suku cadang dengan spesifikasi?', a: 'Bisa. Setiap produk dapat memiliki detail spesifikasi, foto, dan tombol permintaan harga.' },
      { q: 'Apakah melayani Kota dan Kabupaten Tegal?', a: 'Ya. Kami melayani Kota Tegal, Kabupaten Tegal, termasuk Slawi, serta Brebes secara online.' },
      { q: 'Apakah website bisa dikelola sendiri?', a: 'Bisa. Setiap website dilengkapi akses admin untuk memperbarui produk dan konten.' },
    ],
    nearby: [slugOf('Pekalongan'), slugOf('Cilacap'), slugOf('Semarang')],
  },
  {
    slug: slugOf('Cilacap'),
    city: 'Cilacap',
    region: 'Jogja & Jawa Tengah',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Cilacap | WebBisnismu',
    seoDescription:
      'Jasa website Cilacap untuk kontraktor, vendor industri, perikanan, dan usaha lokal. Company profile, website custom, dan aplikasi web. Konsultasi gratis.',
    lead: 'Cilacap memiliki kawasan industri besar, pelabuhan, dan sektor perikanan. Kami membantu kontraktor, vendor, dan usaha di Cilacap tampil profesional di mata klien korporat.',
    sectors: ['Industri & energi', 'Kontraktor & vendor', 'Pelabuhan & logistik', 'Perikanan', 'Wisata pantai'],
    intro: [
      'Kontraktor dan vendor yang ingin bekerja sama dengan perusahaan besar biasanya diminta menunjukkan profil, pengalaman, dan legalitas. Website company profile menjadi rujukan resmi yang bisa dibagikan kapan saja, melengkapi dokumen penawaran.',
      meetOnline,
    ],
    focus: [
      { slug: 'jasa-website-company-profile', text: 'Untuk kontraktor, vendor, dan perusahaan jasa di Cilacap yang perlu menampilkan pengalaman proyek, sertifikasi, dan legalitas.' },
      { slug: 'jasa-website-aplikasi', text: 'Untuk perusahaan yang butuh sistem absensi lapangan, laporan pekerjaan, atau pencatatan inventaris.' },
      { slug: 'jasa-website-landing-page', text: 'Untuk usaha perikanan, kuliner, dan wisata pantai yang ingin promosi sederhana dengan tombol WhatsApp.' },
    ],
    highlights: [
      { icon: 'briefcase', title: 'Siap untuk Tender', text: 'Halaman pengalaman proyek, sertifikasi, dan legalitas tersusun rapi.' },
      { icon: 'clock', title: 'Sistem untuk Tim Lapangan', text: 'Aplikasi web yang bisa diakses dari ponsel untuk absensi dan laporan.' },
      { icon: 'shield', title: 'Badan Usaha Resmi', text: 'Kesepakatan kerja dan invoice resmi dari PT Punya Peluang Studio.' },
    ],
    faqs: [
      { q: 'Bisakah website menampilkan daftar pengalaman proyek?', a: 'Bisa. Pengalaman proyek dapat disusun per tahun, klien, atau jenis pekerjaan, lengkap dengan foto dokumentasi.' },
      { q: 'Apakah bisa membuat aplikasi absensi untuk karyawan lapangan?', a: 'Bisa, melalui layanan website aplikasi. Aplikasi berbasis web dapat diakses dari ponsel tanpa instalasi.' },
      { q: 'Bagaimana proses kerja untuk perusahaan di Cilacap?', a: 'Seluruh proses berjalan online. Rapat kebutuhan bisa dilakukan lewat Zoom sesuai jadwal Anda.' },
    ],
    nearby: [slugOf('Kebumen'), slugOf('Tegal'), slugOf('Jogja')],
  },
  {
    slug: slugOf('Kebumen'),
    city: 'Kebumen',
    region: 'Jogja & Jawa Tengah',
    published: true,
    seoTitle: 'Jasa Pembuatan Website Kebumen | WebBisnismu',
    seoDescription:
      'Jasa website Kebumen untuk produsen genteng, wisata pantai, dan usaha lokal. Company profile, landing page, dan toko online. Mulai Rp500 ribu.',
    lead: 'Kebumen dikenal dengan genteng, pantai selatan, dan kawasan geologi Karangsambung. Website membantu produsen dan usaha wisata Kebumen menjangkau pembeli serta pengunjung dari luar daerah.',
    sectors: ['Genteng & bahan bangunan', 'Wisata pantai & geologi', 'Olahan pangan', 'Pertanian', 'Perdagangan'],
    intro: [
      'Pembeli bahan bangunan dan toko material dari kota lain membutuhkan informasi produk, kapasitas, dan cara pemesanan yang jelas. Sementara itu, pengelola wisata membutuhkan halaman yang menarik untuk calon pengunjung. Keduanya bisa dimulai dengan website yang sederhana.',
      meetOnline,
    ],
    focus: [
      { slug: 'jasa-website-company-profile', text: 'Untuk produsen genteng dan bahan bangunan Kebumen yang ingin menampilkan produk, kapasitas, dan melayani pesanan partai.' },
      { slug: 'jasa-website-landing-page', text: 'Untuk pengelola wisata, penginapan, dan kuliner yang butuh halaman promosi lengkap dengan peta.' },
      { slug: 'jasa-website-toko-online', text: 'Untuk produsen olahan pangan dan produk khas yang ingin menerima pesanan dari luar kota.' },
    ],
    highlights: [
      { icon: 'building', title: 'Profil Produsen', text: 'Produk, kapasitas, dan area pengiriman disajikan untuk pembeli partai.' },
      { icon: 'page', title: 'Mulai dengan Biaya Ringan', text: 'Landing page mulai Rp500 ribu, sudah termasuk domain dan hosting tahun pertama.' },
      { icon: 'chat', title: 'Proses Online', text: 'Semua tahapan bisa berjalan lewat WhatsApp tanpa harus bertemu.' },
    ],
    faqs: [
      { q: 'Bisakah website menampilkan jenis dan ukuran genteng?', a: 'Bisa. Setiap produk dapat memiliki foto, ukuran, kebutuhan per meter persegi, dan tombol permintaan harga.' },
      { q: 'Apakah pengelola wisata desa bisa membuat website?', a: 'Bisa. Landing page cocok untuk menampilkan atraksi, harga tiket, fasilitas, dan lokasi.' },
      { q: 'Apakah bisa konsultasi dulu tanpa biaya?', a: 'Bisa. Konsultasi lewat WhatsApp gratis dan tanpa kewajiban memesan.' },
    ],
    nearby: [slugOf('Cilacap'), slugOf('Jogja'), slugOf('Magelang')],
  },
];

export const publishedAreas = areas.filter((a) => a.published);
export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
export const areaRegions = ['Solo Raya', 'Jogja & Jawa Tengah'] as const;
