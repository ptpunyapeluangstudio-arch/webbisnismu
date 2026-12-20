/**
 * Konten bagian-bagian beranda yang bisa dipakai ulang di halaman lain.
 */
export const reasons = [
  { title: 'Desain Modern & Profesional', text: 'Tampilan yang mewakili karakter dan kualitas bisnis Anda.' },
  { title: 'Responsif di Semua Perangkat', text: 'Nyaman dibuka melalui ponsel, tablet, maupun desktop.' },
  { title: 'Performa Cepat', text: 'Halaman dimuat cepat agar pengunjung tidak menunggu.' },
  { title: 'SEO Friendly', text: 'Struktur ramah mesin pencari agar bisnis lebih mudah ditemukan di Google.' },
  { title: 'Preview di Awal', text: 'Lihat arah desain lebih dulu sebelum pengembangan berjalan penuh.' },
  { title: 'Mudah Dikelola', text: 'Akses login admin untuk memperbarui konten secara mandiri.' },
];

export const steps = [
  { title: 'Konsultasi Gratis', text: 'Diskusikan jenis website, desain, fitur, dan target bisnis Anda.' },
  { title: 'Preview Desain', text: 'Kami siapkan preview arah tampilan sesuai identitas bisnis Anda.' },
  { title: 'Pengembangan', text: 'Setelah detail disepakati dan DP 50%, website mulai dikembangkan.' },
  { title: 'Revisi', text: 'Tinjau hasilnya bersama kami dan sampaikan masukan sesuai paket.' },
  { title: 'Launching', text: 'Website dipublikasikan dan siap online, lengkap dengan akses admin.' },
];

export const afterSales = [
  { icon: 'user', title: 'Akses Login Admin', text: 'Kelola teks, gambar, dan konten website secara mandiri kapan saja.' },
  // TODO: isi masa garansi yang berlaku.
  { icon: 'shield', title: 'Garansi Maintenance', text: 'Pemeliharaan teknis website selama masa garansi setelah website online.' },
  { icon: 'support', title: 'Bantuan Teknis', text: 'Tim kami siap membantu saat website mengalami kendala teknis.' },
  { icon: 'chat', title: 'Konsultasi Lanjutan', text: 'Tetap bisa bertanya seputar website, konten, dan langkah digital berikutnya.' },
  { icon: 'chart', title: 'Pengembangan Lanjutan', text: 'Butuh halaman, fitur, atau integrasi baru? Kami bantu rencanakan.' },
  { icon: 'book', title: 'Panduan Pengelolaan', text: 'Arahan penggunaan dashboard agar tim Anda bisa memperbarui website sendiri.' },
] as const;

/** Prinsip kerja (halaman Tentang Kami). */
export const principles = [
  { icon: 'chat', title: 'Kejelasan', text: 'Kebutuhan, ruang lingkup, harga, dan proses dibicarakan dengan bahasa yang mudah dipahami.' },
  { icon: 'sparkle', title: 'Kualitas', text: 'Detail visual dan teknis diperhatikan agar website mewakili kualitas bisnis Anda.' },
  { icon: 'shield', title: 'Keamanan', text: 'SSL, akses admin, dan pengaturan teknis dasar disiapkan sejak awal.' },
  { icon: 'target', title: 'Relevansi', text: 'Fitur dipilih berdasarkan kebutuhan nyata, bukan sekadar menambah hal yang tidak dipakai.' },
  { icon: 'chart', title: 'Siap Berkembang', text: 'Struktur website disiapkan agar mudah ditambah halaman dan fitur di tahap berikutnya.' },
  { icon: 'support', title: 'Dukungan', text: 'Setelah website online, Anda tetap punya jalur bantuan teknis dan konsultasi.' },
] as const;

/** Poin pendekatan kerja (halaman Tentang Kami). */
export const approachPoints = [
  'Solusi disusun dari kebutuhan bisnis, bukan sekadar mengikuti template.',
  'Preview desain di awal, sehingga arah tampilan disepakati sebelum pengembangan.',
  'Dukungan tetap tersedia setelah website atau aplikasi mulai digunakan.',
];

export const homeFaqs = [
  {
    q: 'Berapa biaya jasa pembuatan website perusahaan?',
    a: 'Harga mulai dari Rp500.000 untuk landing page, Rp1.000.000 untuk company profile, Rp2.500.000 untuk website custom, dan Rp5.000.000 untuk aplikasi web custom. Detail akhir disesuaikan dengan kebutuhan.',
  },
  {
    q: 'Berapa lama proses pembuatan website?',
    a: 'Biasanya 4–7 hari, tergantung jenis website dan fitur yang dibutuhkan. Aplikasi custom mengikuti lingkup yang disepakati.',
  },
  {
    q: 'Apakah sudah termasuk domain dan hosting?',
    a: 'Ya, semua paket website sudah termasuk domain dan hosting sesuai paket yang dipilih.',
  },
  {
    q: 'Apakah website bisa saya kelola sendiri?',
    a: 'Bisa. Setiap website dilengkapi akses login admin untuk mengelola konten secara mandiri.',
  },
  {
    q: 'Apakah bisa membuat website aplikasi seperti absensi atau POS kasir?',
    a: 'Bisa. Kami mengembangkan aplikasi web custom seperti absensi karyawan, POS kasir, manajemen stok, hingga booking hotel.',
  },
  {
    q: 'Apakah melayani jasa website di luar Sragen?',
    a: 'Tentu. Kami berkantor di Sragen dan melayani Solo Raya serta berbagai kota di Indonesia secara online melalui WhatsApp, telepon, atau Zoom.',
  },
];

/** FAQ umum yang ditambahkan ke setiap halaman layanan (setelah FAQ khusus layanan). */
export const serviceCommonFaqs = (renewal?: string) => [
  {
    skipIf: /berapa lama/i,
    q: 'Berapa lama proses pengerjaannya?',
    a: 'Website umumnya selesai dalam 4–7 hari kerja setelah materi lengkap dan DP diterima. Aplikasi atau fitur custom mengikuti lingkup yang disepakati.',
  },
  {
    skipIf: /domain|hosting/i,
    q: 'Apakah domain dan hosting sudah termasuk?',
    a: 'Ya, paket website sudah termasuk domain dan hosting untuk tahun pertama sesuai paket yang dipilih.',
  },
  {
    skipIf: /mobile|responsif/i,
    q: 'Apakah tampilannya mobile friendly?',
    a: 'Ya. Semua website dirancang responsif sehingga nyaman dibuka melalui ponsel, tablet, maupun desktop.',
  },
  {
    skipIf: /ditambah|pengembangan lanjutan/i,
    q: 'Apakah website bisa ditambah halaman atau fitur setelah aktif?',
    a: 'Bisa. Halaman, fitur, maupun integrasi baru dapat direncanakan sebagai pengembangan lanjutan.',
  },
  {
    skipIf: /perpanjangan/i,
    q: 'Berapa biaya perpanjangan tahun berikutnya?',
    a: renewal
      ? `${renewal.replace('Perpanjangan ', 'Biaya perpanjangan ')} untuk domain dan hosting.`
      : 'Biaya perpanjangan disesuaikan dengan skala layanan dan akan diinformasikan sejak awal penawaran.',
  },
];
