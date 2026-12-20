/**
 * Portofolio. Tambah proyek baru = tambah satu objek.
 *
 * Gambar: simpan screenshot di src/assets/portfolio/ (format .jpg/.png),
 * lalu import dan isi `image`. Astro otomatis mengonversi ke WebP,
 * mengatur ukuran, dan lazy-load. Tanpa gambar, kartu menampilkan
 * placeholder rapi.
 *
 * Contoh:
 *   import soloInter from '@/assets/portfolio/solo-inter-sinergi.jpg';
 *   { name: 'PT Solo Inter Sinergi', ..., image: soloInter }
 */
import type { ImageMetadata } from 'astro';

export interface Project {
  name: string;
  category: string;
  industry: string;
  url?: string;
  image?: ImageMetadata;
  featured?: boolean;
}

export const projects: Project[] = [
  { name: 'PT Solo Inter Sinergi', category: 'Company Profile', industry: 'Perusahaan', featured: true },
  { name: 'Sinar World Trip', category: 'Tour & Travel', industry: 'Travel', featured: true },
  { name: 'Sulbar Satu Property', category: 'Landing Page', industry: 'Properti', featured: true },
  { name: 'YACI Foundation', category: 'Company Profile', industry: 'Yayasan', featured: true },
  { name: 'Istana Bahan', category: 'Toko Online', industry: 'Retail', featured: true },
  { name: 'Tirta Jaya Jogja', category: 'Company Profile', industry: 'Perusahaan', featured: true },
  { name: 'RTour Bali', category: 'Tour & Travel', industry: 'Travel', featured: true },
  { name: 'Fokus Inews', category: 'Portal Berita', industry: 'Media', featured: true },
  { name: 'BacaPasal.ID', category: 'Website Custom', industry: 'Arsip & Informasi' },
  { name: 'Matahari Craft Homedecor', category: 'Landing Page', industry: 'Kerajinan' },
  { name: 'Coating Headlamp', category: 'Landing Page', industry: 'Otomotif' },
  { name: 'Aki Lancar Jaya', category: 'Landing Page', industry: 'Otomotif' },
  { name: 'Mixonom Indonesia', category: 'Company Profile', industry: 'F&B' },
];

export const featuredProjects = projects.filter((p) => p.featured);
