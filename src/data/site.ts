/**
 * Data utama perusahaan. Ubah di sini, otomatis berlaku di header,
 * footer, halaman kontak, dan schema SEO (JSON-LD).
 */
export const site = {
  name: 'WebBisnismu',
  legalName: 'PT Punya Peluang Studio',
  url: 'https://webbisnismu.id',
  tagline: 'Jasa Pembuatan Website Profesional untuk Perusahaan',
  description:
    'Jasa pembuatan website perusahaan: company profile, toko online, dan aplikasi web. Badan usaha PT, kantor di Sragen. Konsultasi gratis.',
  foundingYear: 2025,
  /** Legalitas badan hukum (aman ditampilkan publik). */
  legal: {
    form: 'Perseroan Perorangan',
    ahu: 'AHU-010115.AH.01.30.Tahun 2026',
    ahuDate: '16 Februari 2026',
    npwp: '1000000008329907',
    npwpRaw: '1000000008329907',
    npwpDate: '17 Februari 2026',
    seat: 'Kabupaten Klaten, Jawa Tengah',
  },
  phoneDisplay: '(+62) 858-7711-6382',
  phoneE164: '+6285877116382',
  whatsapp: '6285877116382',
  whatsappText: 'Halo WebBisnismu, saya ingin konsultasi pembuatan website.',
  // Email yang tampil di website: hanya domain perusahaan agar terlihat profesional.
  emails: ['hello@webbisnismu.id'],
  address: {
    street: 'Perum. Marison Regency, Kedung Miri, Plosokerep',
    district: 'Kec. Karangmalang',
    city: 'Kabupaten Sragen',
    region: 'Jawa Tengah',
    postalCode: '57222',
    country: 'ID',
  },
  // Isi koordinat kantor (dari Google Maps) untuk memperkuat SEO lokal.
  geo: { lat: -7.4626875, lng: 111.0114375 } as null | { lat: number; lng: number },
  // Link Google Maps resmi kantor (Google Business Profile).
  mapsUrl: 'https://maps.app.goo.gl/namJ9i9PHdHy6EEU9',
  // Akun media sosial resmi: tampil di footer & dipakai schema SEO (sameAs).
  socials: [
    { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/webbisnismu/' },
    { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/profile.php?id=61581539973693' },
    { name: 'Threads', icon: 'threads', url: 'https://www.threads.com/@webbisnismu' },
  ],
  // Tautan profil lain (mis. Google Business Profile) bila sudah ada.
  sameAs: [] as string[],
  ogImage: '/og-default.png',
  /**
   * Analitik. Kosong = tidak ada skrip yang dimuat.
   * ga4Id: Measurement ID dari Google Analytics 4, contoh 'G-XXXXXXXXXX'.
   * gscVerification: isi atribut content dari meta tag verifikasi Google Search Console.
   * Keduanya otomatis nonaktif di build pratinjau (v2.webbisnismu.id).
   */
  analytics: {
    ga4Id: 'G-WZ3N2FN07H',
    gscVerification: '',
  },
} as const;

export const whatsappUrl = (text: string = site.whatsappText) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const fullAddress = () =>
  `${site.address.street}, ${site.address.district}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const mainNav = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/tentang-kami/' },
  { label: 'Layanan', href: '/layanan/' },
  { label: 'Portofolio', href: '/portofolio/' },
  { label: 'Harga', href: '/harga/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Kontak', href: '/kontak/' },
];
