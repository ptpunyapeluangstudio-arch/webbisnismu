/**
 * Area layanan. Kota dengan `published: true` otomatis mendapat halaman
 * /jasa-pembuatan-website-<kota>/ dan masuk sitemap.
 *
 * PENTING untuk SEO: jangan publikasikan kota hanya dengan mengganti
 * nama kota. Isi `intro`, `highlights`, dan `faqs` dengan konten yang
 * benar-benar khas kota tersebut (klien lokal, industri, cara bertemu).
 * Kota yang belum siap biarkan `published: false`: tetap tampil sebagai
 * teks di footer, tanpa halaman.
 */
export interface Area {
  slug: string;
  city: string;
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
  intro?: string[];
  highlights?: { title: string; text: string }[];
  faqs?: { q: string; a: string }[];
}

const city = (name: string): Area => ({
  slug: `jasa-pembuatan-website-${name.toLowerCase().replace(/\s+/g, '-')}`,
  city: name,
  published: false,
});

export const areas: Area[] = [
  {
    ...city('Sragen'),
    published: true,
    seoTitle: 'Jasa Pembuatan Website Sragen Profesional | WebBisnismu',
    seoDescription:
      'Jasa website Sragen untuk perusahaan dan bisnis lokal. Kantor di Karangmalang, Sragen, bisa ketemu langsung. Company profile, toko online, aplikasi web.',
    intro: [
      'WebBisnismu berkantor di Perum. Marison Regency, Plosokerep, Kecamatan Karangmalang, Sragen. Bagi perusahaan dan pelaku bisnis di Sragen, artinya Anda bisa berdiskusi langsung dengan tim kami, tidak hanya lewat chat.',
      'Kami melayani pembuatan website company profile, toko online, website custom, hingga aplikasi web untuk bisnis di seluruh Kabupaten Sragen dan kota-kota sekitarnya di Solo Raya.',
    ],
    highlights: [
      {
        title: 'Bisa Bertemu Langsung',
        text: 'Kantor kami berada di Karangmalang, Sragen. Konsultasi tatap muka bisa dijadwalkan sesuai waktu Anda.',
      },
      {
        title: 'Paham Pasar Lokal',
        text: 'Kami memahami karakter bisnis di Sragen dan Solo Raya, sehingga isi dan tampilan website relevan dengan calon pelanggan Anda.',
      },
      {
        title: 'Badan Usaha Resmi',
        text: 'Dikerjakan oleh PT Punya Peluang Studio, lengkap dengan kesepakatan kerja dan invoice resmi.',
      },
    ],
    faqs: [
      {
        q: 'Di mana lokasi kantor WebBisnismu di Sragen?',
        a: 'Perum. Marison Regency, Kedung Miri, Plosokerep, Kec. Karangmalang, Kabupaten Sragen, Jawa Tengah 57222.',
      },
      {
        q: 'Apakah bisa konsultasi langsung di kantor?',
        a: 'Bisa. Hubungi kami lewat WhatsApp terlebih dahulu untuk menjadwalkan pertemuan.',
      },
    ],
  },
  city('Klaten'),
  city('Karanganyar'),
  city('Sukoharjo'),
  city('Wonogiri'),
  city('Boyolali'),
  city('Surakarta'),
  city('Yogyakarta'),
  city('Magelang'),
  city('Salatiga'),
  city('Semarang'),
  city('Kebumen'),
  city('Cilacap'),
  city('Tegal'),
  city('Pekalongan'),
];

export const publishedAreas = areas.filter((a) => a.published);
