/**
 * Testimoni klien dari ulasan Google Maps WebBisnismu.
 *
 * Salin ulasan apa adanya (jangan diubah isinya) dari Google Maps.
 * Selama `reviews` masih kosong, bagian testimoni tidak ditampilkan.
 */
export interface Review {
  /** Nama pengulas seperti tampil di Google. */
  name: string;
  /** Bintang 1–5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Isi ulasan, disalin persis. */
  text: string;
  /** Keterangan waktu, mis. "2 bulan lalu" atau "Mei 2026". Opsional. */
  date?: string;
  /** Usaha/perusahaan pengulas bila diketahui. Opsional. */
  company?: string;
}

export const googleReviews = {
  /** Tautan profil Google Maps WebBisnismu. */
  url: 'https://maps.app.goo.gl/wFfj66gsyhm3BQxT7',
  /** Rating rata-rata dan jumlah ulasan seperti tampil di Google. Isi bila tersedia. */
  rating: null as number | null,
  count: null as number | null,
};

export const reviews: Review[] = [];
