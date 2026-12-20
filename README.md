# webbisnismu.id

Website resmi WebBisnismu (PT Punya Peluang Studio), dibangun dengan [Astro](https://astro.build).
Situsnya statis: tanpa JavaScript di sisi pengunjung, font di-host sendiri, dan semua halaman dibuat saat build.

**Skor Lighthouse (mobile):** Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100

## Menjalankan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
```

```bash
npm run dev
```

Buka http://localhost:4321. Perubahan file langsung terlihat.

```bash
npm run build
```

Hasil build ada di folder `dist/`. Perintah ini juga mengecek error TypeScript.

## Struktur

```
src/
├── data/            ← SEMUA KONTEN ADA DI SINI
│   ├── site.ts        data perusahaan, kontak, menu
│   ├── services.ts    layanan → halaman /layanan/<slug>/
│   ├── areas.ts       kota → halaman /jasa-pembuatan-website-<kota>/
│   ├── portfolio.ts   daftar portofolio
│   └── content.ts     alasan, proses kerja, after sales, FAQ beranda
├── content/blog/    artikel blog (file .md)
├── components/      komponen tampilan (kartu, header, footer, dll.)
│   └── sections/      bagian halaman yang dipakai ulang
├── layouts/         BaseLayout: SEO, header, footer
├── lib/schema.ts    structured data (JSON-LD) untuk Google
├── pages/           halaman & URL
└── styles/global.css  warna, font, ukuran (variabel di :root)
```

## Tugas umum

### Mengubah kontak, alamat, atau nomor WhatsApp
Edit `src/data/site.ts`. Header, footer, halaman kontak, tombol WhatsApp, dan schema SEO ikut berubah.

### Menambah atau mengubah layanan
Tambah satu objek di `src/data/services.ts`. Halaman `/layanan/<slug>/` dibuat otomatis, lengkap dengan
title, meta description, schema Service dan FAQPage, serta masuk sitemap. Layanan dengan `priceFrom`
otomatis tampil di tabel harga.

### Menambah halaman kota (SEO lokal)
Di `src/data/areas.ts`, ubah kota menjadi `published: true` lalu isi `seoTitle`, `seoDescription`,
`intro`, `highlights`, dan `faqs`. Contoh lengkapnya ada di data Sragen.

> **Jangan** menerbitkan halaman kota yang isinya sama dan hanya beda nama kota. Google menganggapnya
> *doorway page*. Tulis konten khas kota tersebut: klien lokal, industri setempat, cara bertemu.

### Menambah portofolio dan screenshot
1. Simpan screenshot di `src/assets/portfolio/`, misalnya `solo-inter-sinergi.jpg` (lebar ±1280px).
2. Di `src/data/portfolio.ts`:
   ```ts
   import soloInter from '@/assets/portfolio/solo-inter-sinergi.jpg';
   // ...
   { name: 'PT Solo Inter Sinergi', category: 'Company Profile', industry: 'Perusahaan',
     url: 'https://alamat-website-klien.com', image: soloInter, featured: true },
   ```
   Astro otomatis mengonversi gambar ke WebP, membuat beberapa ukuran, dan memasang lazy-load.
   `featured: true` berarti proyek tampil di beranda.

### Menulis artikel blog
Buat file baru `src/content/blog/judul-artikel.md`:

```md
---
title: "Berapa Biaya Jasa Pembuatan Website Perusahaan?"
description: "Rincian biaya pembuatan website perusahaan, dari company profile hingga aplikasi web."
published: 2027-01-15
---

Isi artikel ditulis dengan Markdown. Gunakan ## untuk subjudul.
```

Nama file menjadi URL (`/blog/judul-artikel/`). Tambahkan `draft: true` untuk menyembunyikan artikel.
Selama belum ada artikel, halaman `/blog/` diberi `noindex` dan tidak masuk sitemap. Peringatan
"collection blog is empty" saat build juga normal.

### Mengganti warna atau font
Ubah variabel di bagian `:root` dalam `src/styles/global.css`.

## SEO yang sudah terpasang
- Title, meta description, dan canonical unik di setiap halaman
- Open Graph dan Twitter Card (`public/og-default.png`, 1200×630)
- JSON-LD: ProfessionalService (alamat Sragen), WebSite, Service, FAQPage, BreadcrumbList, BlogPosting
- `sitemap-index.xml` otomatis dan `robots.txt`
- Satu H1 per halaman dengan struktur heading yang rapi
- URL konsisten dengan garis miring di akhir (`/layanan/`)

## Deploy (Netlify)
`netlify.toml` sudah berisi perintah build, redirect `www` ke non-www (301), cache aset, dan header keamanan.
Hubungkan repositori ke Netlify, lalu arahkan domain webbisnismu.id ke Netlify.

**Sebelum pindah dari WordPress:** buat redirect 301 dari URL lama ke URL baru di `netlify.toml`,
supaya peringkat Google tidak hilang. Contoh:

```toml
[[redirects]]
  from = "/jasa-website-landing-page/"
  to = "/layanan/jasa-website-landing-page/"
  status = 301
```

## Yang masih perlu dilengkapi
- [ ] Screenshot dan URL setiap portofolio (`src/data/portfolio.ts`)
- [ ] Logo asli (`src/components/Logo.astro`, `public/favicon.svg`)
- [ ] Masa garansi maintenance (`src/data/content.ts`)
- [ ] Koordinat kantor dan tautan Google Business Profile / media sosial (`src/data/site.ts`: `geo`, `sameAs`)
- [ ] Harga Toko Online, Tour & Travel, Portal Berita (saat ini "Konsultasikan")
- [ ] Testimoni klien (belum ada bagiannya; tambahkan setelah datanya tersedia)
- [ ] Halaman Kebijakan Privasi dan Syarat & Ketentuan
