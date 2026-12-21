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
│   ├── services.ts    layanan → halaman /layanan/<slug>/ (harga, fitur, FAQ)
│   ├── service-details.ts  isi tambahan halaman layanan (hero, cocok untuk, struktur, dll.)
│   ├── areas.ts       15 kota → /jasa-pembuatan-website-<kota>/ + /area-layanan/
│   ├── portfolio.ts   daftar portofolio
│   ├── content.ts     alasan, proses kerja, after sales, prinsip kerja, FAQ
│   └── legal.ts       isi Kebijakan Privasi dan Syarat & Ketentuan
├── content/blog/    artikel blog (file .md)
├── components/      komponen tampilan (kartu, header, footer, dll.)
│   └── sections/      bagian halaman yang dipakai ulang
├── layouts/         BaseLayout: SEO, header, footer
├── lib/schema.ts    structured data (JSON-LD) untuk Google
├── lib/blog.ts      daftar artikel, waktu baca, ikon kategori
├── pages/           halaman & URL
└── styles/global.css  warna, font, ukuran (variabel di :root)
```

## Tugas umum

### Mengubah kontak, alamat, atau nomor WhatsApp
Edit `src/data/site.ts`. Header, footer, halaman kontak, tombol WhatsApp, dan schema SEO ikut berubah.

### Menambah atau mengubah layanan
Tambah satu objek di `src/data/services.ts`. Halaman `/layanan/<slug>/` dibuat otomatis, lengkap dengan
title, meta description, schema Service dan FAQPage, serta masuk sitemap. Layanan dengan `priceFrom`
otomatis tampil di tabel harga. Isi juga entri dengan slug yang sama di `src/data/service-details.ts`
(teks hero, "cocok untuk", struktur halaman, kategori portofolio yang ditampilkan).

### Halaman kota (SEO lokal)
Ada 15 halaman kota (`/jasa-pembuatan-website-<kota>/`) dan halaman daftar `/area-layanan/`.
Semua isinya diatur di `src/data/areas.ts`: `lead` (hero), `sectors`, `intro`, `focus` (3 layanan
unggulan beserta alasannya), `highlights`, `faqs`, dan `nearby` (kota sekitar). Untuk menambah kota,
salin satu entri lalu tulis ulang semua isinya.

> **Jangan** menerbitkan halaman kota yang isinya sama dan hanya beda nama kota. Google menganggapnya
> *doorway page*. Tulis konten khas kota tersebut: industri setempat, layanan yang relevan, cara bertemu.
> Jangan menulis "klien kami di <kota>" kecuali memang ada.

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
seoTitle: "Biaya Website Perusahaan | WebBisnismu"   # opsional, maks. 60 karakter
description: "Rincian biaya pembuatan website perusahaan, dari company profile hingga aplikasi web."
category: "Harga & Biaya"
published: 2027-01-15
---

Isi artikel ditulis dengan Markdown. Gunakan ## untuk subjudul.
```

Nama file menjadi URL (`/blog/judul-artikel/`). Tambahkan `draft: true` untuk menyembunyikan artikel.
Sembilan artikel lama dari WordPress sudah dipindahkan ke folder ini.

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

`netlify.toml` sudah berisi perintah build, redirect `www` ke non-www, cache aset, header keamanan,
dan **redirect 301 dari semua URL WordPress lama** (artikel, portofolio, kategori, tag) agar
peringkat Google tidak hilang.

### 1. Hubungkan repositori (sekali saja)
1. Masuk ke https://app.netlify.com → **Add new project → Import an existing project → GitHub**.
2. Pilih repositori `ptpunyapeluangstudio-arch/webbisnismu`.
3. Pengaturan build terisi otomatis dari `netlify.toml` (build `npm run build`, folder `dist`). Klik **Deploy**.
4. Tunggu sekitar 1 menit, lalu cek hasilnya di alamat sementara `https://<nama-acak>.netlify.app`.

Setelah ini, setiap push ke cabang `main` otomatis di-deploy ulang.

### 2. Cek di alamat sementara sebelum pindah domain
- Semua halaman tampil dan tombol WhatsApp berfungsi.
- Coba redirect, misalnya `https://<nama-acak>.netlify.app/jasa-website-klaten/` harus pindah ke `/blog/jasa-website-klaten/`.

### 3. Pindahkan domain webbisnismu.id
1. Di Netlify: **Domain management → Add a domain** → `webbisnismu.id` (tambahkan juga `www.webbisnismu.id`).
2. Di pengelola domain (tempat membeli domain), ubah DNS sesuai petunjuk Netlify. Ada dua pilihan:
   - pakai **nameserver Netlify** (paling mudah), atau
   - tetap di DNS lama: record **A** `@` → `75.2.60.5`, dan **CNAME** `www` → `<nama-acak>.netlify.app`.
3. Tunggu propagasi DNS (beberapa menit sampai 24 jam). Netlify memasang SSL (HTTPS) otomatis.
4. **Email `hello@webbisnismu.id` jangan sampai mati:** kalau memakai nameserver Netlify, salin
   dulu semua record **MX** (dan TXT/SPF) dari DNS lama ke DNS Netlify.

### 4. Setelah domain aktif
- Google Search Console: kirim ulang `https://webbisnismu.id/sitemap-index.xml`.
- Biarkan hosting WordPress lama aktif beberapa hari sebagai cadangan, lalu matikan.

## Yang masih perlu dilengkapi
- [x] Portofolio lengkap dengan screenshot (tambah proyek baru di `src/data/portfolio.ts`)
- [ ] Tinjau 9 artikel lama: sebagian masih menyasar "UMKM", "murah", dan "Klaten" (`src/content/blog/`)
- [x] Logo asli (`src/assets/brand/logo-webbisnismu.png`; favicon & `public/logo.png` dibuat dari file ini)
- [ ] Masa garansi maintenance (`src/data/content.ts`)
- [ ] Koordinat kantor dan tautan Google Business Profile / media sosial (`src/data/site.ts`: `geo`, `sameAs`)
- [ ] Harga Toko Online, Tour & Travel, Portal Berita (saat ini "Konsultasikan")
- [ ] Testimoni klien: salin ulasan Google Maps ke `src/data/testimonials.ts` (bagian testimoni di beranda otomatis tampil setelah diisi)
- [ ] Tinjau draf Kebijakan Privasi dan Syarat & Ketentuan (`src/data/legal.ts`), sebaiknya bersama penasihat hukum
- [ ] Nomor legalitas (NIB / AHU / NPWP) bila ingin ditampilkan di Tentang Kami
- [ ] Tinjau gambaran usaha tiap kota di `src/data/areas.ts` (sektor dan contoh usaha ditulis umum)
- [ ] Foto dan nama tim untuk bagian "Tim Kami" (belum dibuat)
