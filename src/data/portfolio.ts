/**
 * Portofolio. Tambah proyek baru = tambah satu objek.
 *
 * Gambar: simpan screenshot di src/assets/portfolio/ (.jpg/.png),
 * import di bawah, lalu isi `image`. Astro otomatis mengonversi ke
 * WebP, mengatur ukuran, dan lazy-load. Tanpa gambar, kartu
 * menampilkan placeholder rapi.
 *
 * `featured: true` = tampil di beranda (idealnya 8 proyek).
 */
import type { ImageMetadata } from 'astro';
import akiLancarJaya from '@/assets/portfolio/aki-lancar-jaya.png';
import coatingHeadlamp from '@/assets/portfolio/coating-headlamp.png';
import gtsLogistics from '@/assets/portfolio/gts-logistics.png';
import langgengBerkahJaya from '@/assets/portfolio/langgeng-berkah-jaya.png';
import mixonom from '@/assets/portfolio/mixonom-indonesia.png';
import soloInterSinergi from '@/assets/portfolio/pt-solo-inter-sinergi.png';
import sinarWorldTrip from '@/assets/portfolio/sinar-world-trip.png';
import sulbarSatuProperty from '@/assets/portfolio/sulbar-satu-property.png';
import tirtaJaya from '@/assets/portfolio/tirta-jaya-jogja.png';
import yaci from '@/assets/portfolio/yaci-foundation.png';

export interface Project {
  name: string;
  category: string;
  industry: string;
  url?: string;
  image?: ImageMetadata;
  featured?: boolean;
}

export const projects: Project[] = [
  { name: 'PT Solo Inter Sinergi', category: 'Company Profile', industry: 'Perusahaan', url: 'https://ptsolointersinergi.com/', image: soloInterSinergi, featured: true },
  { name: 'GTS Logistics', category: 'Company Profile', industry: 'Logistik', url: 'https://www.gts-indonesialogistics.com/', image: gtsLogistics, featured: true },
  { name: 'Langgeng Berkah Jaya', category: 'Company Profile', industry: 'Aluminium & Konstruksi', url: 'https://www.langgengberkahjaya.com/', image: langgengBerkahJaya, featured: true },
  { name: 'YACI Foundation', category: 'Company Profile', industry: 'Yayasan', url: 'https://adindracintaindonesiafoundation.or.id/id/', image: yaci, featured: true },
  { name: 'Sinar World Trip', category: 'Tour & Travel', industry: 'Travel', url: 'https://sinarworldtrip.com/', image: sinarWorldTrip, featured: true },
  { name: 'Tirta Jaya Jogja', category: 'Company Profile', industry: 'Jasa Teknik', url: 'https://ahlisumurdanpompaair.com/', image: tirtaJaya, featured: true },
  { name: 'Mixonom Indonesia', category: 'Company Profile', industry: 'F&B', url: 'https://houseofmixonom.com/', image: mixonom, featured: true },
  { name: 'Sulbar Satu Property', category: 'Website Properti', industry: 'Properti', url: 'https://jualrumahsulbar.com/', image: sulbarSatuProperty, featured: true },
  { name: 'Coating Headlamp', category: 'Landing Page', industry: 'Otomotif', url: 'https://coatingheadlamp.id/', image: coatingHeadlamp },
  { name: 'Aki Lancar Jaya', category: 'Landing Page', industry: 'Otomotif', url: 'https://jualaki.my.id/', image: akiLancarJaya },
  { name: 'Istana Bahan', category: 'Toko Online', industry: 'Retail' },
  { name: 'RTour Bali', category: 'Tour & Travel', industry: 'Travel' },
  { name: 'Fokus Inews', category: 'Portal Berita', industry: 'Media' },
  { name: 'BacaPasal.ID', category: 'Website Arsip', industry: 'Informasi Hukum' },
  { name: 'Matahari Craft Homedecor', category: 'Landing Page', industry: 'Kerajinan' },
];

export const featuredProjects = projects.filter((p) => p.featured);
