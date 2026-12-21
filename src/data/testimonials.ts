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
  /**
   * Keterangan waktu, sebaiknya bulan/tahun (mis. "Mei 2026"). Hindari
   * "2 bulan lalu" karena teks di website statis tidak ikut berubah.
   */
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

// Disalin dari Google Maps (Desember 2026). Ulasan yang di Google terpotong
// ("...") hanya diambil bagian yang terlihat.
export const reviews: Review[] = [
  {
    name: 'Teresia ardiza Bhernice',
    rating: 5,
    text: 'Puas banget sama hasil website nya, proses diskusinya juga enak jadi bisa request sesuai kebutuhan kita. Untuk harganya juga oke bangett..mantab deh pokoknya 👍👍',
  },
  {
    name: 'Langgeng Berkah Jaya',
    rating: 5,
    text: 'Allhamdulilah Pelayanan responsif dan komunikatif. Website yang dibuat juga sesuai dengan kebutuhan kami, Proses cepat hasilnya mantap..',
  },
  {
    name: 'Jefry Simorangkir',
    rating: 5,
    text: 'Mantap proses pembuatan Web sangat memuaskan dan terbantu jika mengalami hambatan jossss pokoke',
  },
  {
    name: 'johannes sitompul',
    rating: 5,
    text: 'Team yang responsif, sangat kooperatif dan mudah memahami kemauan kitaa',
  },
  {
    name: 'Djoeragan Kopi',
    rating: 5,
    text: 'Joss, saya buat web disini dan adminnya ramah walau saya banyak request 👍👍',
  },
];
