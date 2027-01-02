/**
 * Portofolio. Tambah proyek baru = tambah satu objek.
 *
 * Gambar: simpan screenshot di src/assets/portfolio/ (.jpg/.png),
 * import di bawah, lalu isi `image`. Astro otomatis mengonversi ke
 * WebP, mengatur ukuran, dan lazy-load. Tanpa gambar, kartu
 * menampilkan placeholder rapi.
 *
 * `featured: true` = tampil di beranda (idealnya 8 proyek).
 * `portfolioOnly: true` = hanya tampil di halaman Portofolio (tidak dipakai di
 *   beranda, detail layanan, maupun halaman kota).
 */
import type { ImageMetadata } from 'astro';
import adindraOffice from '@/assets/portfolio/adindra-office.png';
import akiLancarJaya from '@/assets/portfolio/aki-lancar-jaya.png';
import coatingHeadlamp from '@/assets/portfolio/coating-headlamp.png';
import edugamaAcademy from '@/assets/portfolio/edugama-academy.png';
import happyMassage from '@/assets/portfolio/happy-massage-24-hour.png';
import langgengBerkahJaya from '@/assets/portfolio/langgeng-berkah-jaya.png';
import soloInterSinergi from '@/assets/portfolio/pt-solo-inter-sinergi.png';
import sinarWorldTrip from '@/assets/portfolio/sinar-world-trip.png';
import ssmja from '@/assets/portfolio/ssmja.png';
import sulbarSatuProperty from '@/assets/portfolio/sulbar-satu-property.png';
import tirtaJaya from '@/assets/portfolio/tirta-jaya-jogja.png';
import yaci from '@/assets/portfolio/yaci-foundation.png';
import biogasNusantara from '@/assets/portfolio/biogas-nusantara.png';
import baliPrivateTour from '@/assets/portfolio/bali-private-tour.png';
import makotoAsuransi from '@/assets/portfolio/makoto-mitra-asuransi.png';
import samuderaSteel from '@/assets/portfolio/samudera-steel.png';
import eastIndonesiaTours from '@/assets/portfolio/east-indonesia-tours-tinggi.png';
import revelationJourney from '@/assets/portfolio/revelation-journey-tinggi.png';

export interface Project {
  name: string;
  category: string;
  industry: string;
  url?: string;
  image?: ImageMetadata;
  featured?: boolean;
  portfolioOnly?: boolean;
}

export const projects: Project[] = [
  { name: 'Edugama Academy', category: 'Website Aplikasi', industry: 'Pendidikan', url: 'https://edugamaacademy.id/', image: edugamaAcademy, featured: true },
  { name: 'Adindra Office', category: 'Website Custom', industry: 'Virtual Office', url: 'https://adindraoffice.id/', image: adindraOffice, featured: true },
  { name: 'Tirta Jaya Jogja', category: 'Company Profile', industry: 'Jasa Teknik', url: 'https://ahlisumurdanpompaair.com/', image: tirtaJaya, featured: true },
  { name: 'PT Solo Inter Sinergi', category: 'Company Profile', industry: 'Perusahaan', url: 'https://ptsolointersinergi.com/', image: soloInterSinergi, featured: true },
  { name: 'SSMJA', category: 'Company Profile', industry: 'Konsultan Bisnis', url: 'https://ssmja.com/', image: ssmja, featured: true },
  { name: 'Coating Headlamp', category: 'Landing Page', industry: 'Otomotif', url: 'https://coatingheadlamp.id/', image: coatingHeadlamp, featured: true },
  { name: 'Aki Lancar Jaya', category: 'Landing Page', industry: 'Otomotif', url: 'https://jualaki.my.id/', image: akiLancarJaya, featured: true },
  { name: 'Happy Massage 24 Hour', category: 'Company Profile', industry: 'Spa & Wellness', url: 'https://massage24hourbali.com/', image: happyMassage, featured: true },
  { name: 'Langgeng Berkah Jaya', category: 'Company Profile', industry: 'Aluminium & Konstruksi', url: 'https://www.langgengberkahjaya.com/', image: langgengBerkahJaya },
  { name: 'YACI Foundation', category: 'Company Profile', industry: 'Yayasan', url: 'https://adindracintaindonesiafoundation.or.id/id/', image: yaci },
  { name: 'Sinar World Trip', category: 'Tour & Travel', industry: 'Travel', url: 'https://sinarworldtrip.com/', image: sinarWorldTrip },
  { name: 'Sulbar Satu Property', category: 'Website Properti', industry: 'Properti', url: 'https://jualrumahsulbar.com/', image: sulbarSatuProperty },
  { name: 'Biogas Nusantara', category: 'Company Profile', industry: 'Energi Terbarukan', url: 'https://biogasnusantara.com/', image: biogasNusantara, portfolioOnly: true },
  { name: 'Bali Private Tour & Transport', category: 'Tour & Travel', industry: 'Travel', url: 'https://baliprivatetourandtransport.com/', image: baliPrivateTour, portfolioOnly: true },
  { name: 'East Indonesia Tours', category: 'Tour & Travel', industry: 'Travel', url: 'https://eastindonesiatours.com/', image: eastIndonesiaTours, portfolioOnly: true },
  { name: 'Revelation Journey', category: 'Tour & Travel', industry: 'Travel', url: 'https://revelation-journey.com/', image: revelationJourney, portfolioOnly: true },
  { name: 'Makoto Mitra Asuransi', category: 'Company Profile', industry: 'Asuransi', url: 'https://makoto-asuransi.co.id/', image: makotoAsuransi, portfolioOnly: true },
  { name: 'Samudera Steel', category: 'Company Profile', industry: 'Pengecoran Logam', url: 'https://samuderasteel.id/', image: samuderaSteel, portfolioOnly: true },
];

/** Proyek yang boleh dipakai di luar halaman Portofolio (detail layanan, halaman kota). */
export const sharedProjects = projects.filter((p) => !p.portfolioOnly);

export const featuredProjects = projects.filter((p) => p.featured);
