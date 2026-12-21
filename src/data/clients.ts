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
];
