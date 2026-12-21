/**
 * Logo klien untuk bagian "Dipercaya klien".
 * Simpan logo (PNG transparan) di src/assets/clients/, lalu tambahkan di sini.
 * `dark: true` untuk logo yang dibuat di atas latar gelap.
 */
import type { ImageMetadata } from 'astro';
import edugama from '@/assets/clients/edugama-academy.png';
import adindra from '@/assets/clients/adindra-office.png';
import tirtaJaya from '@/assets/clients/tirta-jaya-jogja.png';
import soloInter from '@/assets/clients/pt-solo-inter-sinergi.png';
import ssmja from '@/assets/clients/ssmja.png';
import jualaki from '@/assets/clients/aki-lancar-jaya.png';
import happyMassage from '@/assets/clients/happy-massage-24-hour.png';
import langgeng from '@/assets/clients/langgeng-berkah-jaya.png';
import yaci from '@/assets/clients/yaci-foundation.png';
import worldtrip from '@/assets/clients/sinar-world-trip.png';
import sulbar from '@/assets/clients/sulbar-satu-property.png';
import jerindo from '@/assets/clients/jerindo-karya-nusantara.png';
import baliPrivate from '@/assets/clients/bali-private-tour.png';
import aspan from '@/assets/clients/aspan-logam-jaya.png';
import fokusinews from '@/assets/clients/fokusinews.png';
import ngp from '@/assets/clients/ngp-law-firm.png';
import kykie from '@/assets/clients/akademi-mediator-kykie.png';
import brv from '@/assets/clients/berita-republik-viral.png';
import makoto from '@/assets/clients/makoto-mitra-asuransi.png';
import biogas from '@/assets/clients/biogas-nusantara.png';

export interface Client {
  name: string;
  logo: ImageMetadata;
  dark?: boolean;
}

export const clients: Client[] = [
  { name: 'Edugama Academy', logo: edugama },
  { name: 'Adindra Office', logo: adindra },
  { name: 'Tirta Jaya Jogja', logo: tirtaJaya },
  { name: 'PT Solo Inter Sinergi', logo: soloInter },
  { name: 'SSMJA', logo: ssmja, dark: true },
  { name: 'Aki Lancar Jaya', logo: jualaki },
  { name: 'Happy Massage 24 Hour', logo: happyMassage },
  { name: 'Langgeng Berkah Jaya', logo: langgeng },
  { name: 'YACI Foundation', logo: yaci },
  { name: 'Sinar World Trip', logo: worldtrip },
  { name: 'Sulbar Satu Property', logo: sulbar },
  { name: 'CV. Jerindo Karya Nusantara', logo: jerindo },
  { name: 'Bali Private Tour & Transport', logo: baliPrivate },
  { name: 'Aspan Logam Jaya', logo: aspan },
  { name: 'Fokusinews', logo: fokusinews },
  { name: 'NGP Law Firm', logo: ngp },
  { name: 'Akademi Mediator Kykie', logo: kykie },
  { name: 'Berita Republik Viral', logo: brv },
  { name: 'Makoto Mitra Asuransi', logo: makoto },
  { name: 'Biogas Nusantara', logo: biogas },
];
