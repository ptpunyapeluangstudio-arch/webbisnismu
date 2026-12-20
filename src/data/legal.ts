/**
 * Isi halaman Kebijakan Privasi dan Syarat & Ketentuan.
 * CATATAN: ini draf umum. Tinjau dan sesuaikan dengan praktik
 * WebBisnismu (sebaiknya bersama penasihat hukum) sebelum dianggap final.
 */
export interface LegalItem {
  title: string;
  /** Paragraf; baris yang diawali "- " ditampilkan sebagai butir daftar. */
  body: string[];
}
export interface LegalGroup {
  id: string;
  icon: 'user' | 'check-circle' | 'layout' | 'globe' | 'shield' | 'mail' | 'file' | 'briefcase' | 'clock' | 'support' | 'lock';
  title: string;
  heading: string;
  intro: string;
  items: LegalItem[];
}

export const legalUpdated = new Date('2026-12-20');

export const privacyGroups: LegalGroup[] = [
  {
    id: 'data',
    icon: 'user',
    title: 'Data yang Kami Kelola',
    heading: 'Ruang Lingkup, Jenis Data, dan Sumber Informasi.',
    intro: 'Informasi apa yang dapat kami kelola dan dari mana informasi tersebut diperoleh.',
    items: [
      {
        title: 'Tentang kebijakan ini',
        body: [
          'Kebijakan Privasi ini menjelaskan bagaimana PT Punya Peluang Studio, melalui layanan WebBisnismu, mengumpulkan, menggunakan, menyimpan, dan melindungi informasi pengunjung website maupun klien yang menggunakan layanan kami.',
          'Kebijakan ini berlaku untuk website webbisnismu.id, komunikasi layanan, proses pemesanan, serta layanan pembuatan dan pengelolaan website yang kami sediakan.',
        ],
      },
      {
        title: 'Informasi yang kami kumpulkan',
        body: [
          'Informasi yang dapat kami kumpulkan antara lain:',
          '- nama, nama bisnis atau perusahaan, nomor WhatsApp, dan alamat email;',
          '- informasi kebutuhan website yang Anda sampaikan saat konsultasi;',
          '- materi website seperti logo, teks, foto, dan dokumen pendukung;',
          '- data administrasi seperti invoice dan bukti pembayaran;',
          '- data teknis kunjungan website seperti jenis perangkat dan halaman yang dibuka.',
        ],
      },
      {
        title: 'Sumber informasi',
        body: [
          'Informasi diperoleh langsung dari Anda saat menghubungi kami melalui WhatsApp, email, form kontak, atau saat menyerahkan materi proyek, serta dari data teknis yang tercatat ketika website diakses.',
        ],
      },
    ],
  },
  {
    id: 'penggunaan',
    icon: 'check-circle',
    title: 'Penggunaan Data',
    heading: 'Tujuan dan Dasar Pemrosesan Informasi.',
    intro: 'Mengapa data digunakan dan dasar yang mendukung pemrosesan tersebut.',
    items: [
      {
        title: 'Tujuan penggunaan data',
        body: [
          'Informasi yang kami kelola dapat digunakan untuk:',
          '- menanggapi konsultasi dan menyusun penawaran;',
          '- mengerjakan, meluncurkan, dan memelihara website klien;',
          '- mendaftarkan serta memperpanjang domain dan hosting;',
          '- menerbitkan invoice dan mencatat pembayaran;',
          '- memberikan bantuan teknis dan informasi layanan;',
          '- meningkatkan kualitas website dan layanan kami.',
          'Kami tidak menggunakan data pribadi untuk tujuan lain tanpa dasar yang sesuai.',
        ],
      },
      {
        title: 'Dasar pemrosesan',
        body: [
          'Pemrosesan dilakukan berdasarkan persetujuan Anda, pelaksanaan perjanjian layanan, pemenuhan kewajiban hukum, atau kepentingan yang sah dalam menjalankan layanan, dengan memperhatikan ketentuan pelindungan data pribadi yang berlaku di Indonesia.',
        ],
      },
    ],
  },
  {
    id: 'layanan',
    icon: 'layout',
    title: 'Layanan & Komunikasi',
    heading: 'Akun, Infrastruktur, Pembayaran, dan Komunikasi.',
    intro: 'Ketentuan privasi yang berkaitan langsung dengan layanan website klien.',
    items: [
      {
        title: 'Domain, hosting, dan akses admin',
        body: [
          'Untuk menjalankan website, kami dapat mengelola data pendaftaran domain, akun hosting, dan akun admin website. Klien bertanggung jawab menjaga kerahasiaan akses login yang telah diserahkan.',
        ],
      },
      {
        title: 'Invoice dan pembayaran',
        body: [
          'Data pembayaran seperti nama pengirim, nominal, dan tanggal transfer dicatat untuk keperluan administrasi. Kami tidak menyimpan data kartu atau PIN perbankan Anda.',
        ],
      },
      {
        title: 'Komunikasi dan dukungan',
        body: [
          'Riwayat percakapan melalui WhatsApp atau email dapat disimpan untuk menjaga kesinambungan proyek, revisi, dan bantuan teknis.',
        ],
      },
    ],
  },
  {
    id: 'pihak-ketiga',
    icon: 'globe',
    title: 'Teknologi & Pihak Ketiga',
    heading: 'Penyedia Layanan, Cookie, dan Analitik.',
    intro: 'Teknologi pendukung yang dapat terlibat dalam penyediaan layanan.',
    items: [
      {
        title: 'Penyedia layanan pihak ketiga',
        body: [
          'Layanan kami dapat melibatkan penyedia domain, hosting, email, pembayaran, peta, dan analitik. Data dibagikan sebatas yang diperlukan agar layanan tersebut dapat berjalan.',
        ],
      },
      {
        title: 'Cookie dan analitik',
        body: [
          'Website dapat menggunakan cookie atau alat analitik untuk memahami penggunaan halaman secara umum. Anda dapat mengatur atau menonaktifkan cookie melalui pengaturan browser.',
        ],
      },
    ],
  },
  {
    id: 'keamanan',
    icon: 'shield',
    title: 'Keamanan & Penyimpanan',
    heading: 'Keamanan, Masa Simpan, dan Data Website Klien.',
    intro: 'Bagaimana data dijaga dan berapa lama data disimpan.',
    items: [
      {
        title: 'Keamanan data',
        body: [
          'Kami menerapkan langkah yang wajar untuk melindungi data, antara lain pembatasan akses, penggunaan SSL, dan pengamanan akun. Namun, tidak ada sistem yang sepenuhnya bebas risiko.',
        ],
      },
      {
        title: 'Masa penyimpanan',
        body: [
          'Data disimpan selama diperlukan untuk menjalankan layanan, memenuhi kewajiban administrasi dan hukum, atau menyelesaikan kebutuhan dukungan.',
        ],
      },
      {
        title: 'Data pada website milik klien',
        body: [
          'Data yang dikumpulkan oleh website klien dari pengunjungnya (misalnya melalui form) menjadi tanggung jawab klien sebagai pemilik website. Klien disarankan memiliki kebijakan privasi sendiri.',
        ],
      },
    ],
  },
  {
    id: 'hak',
    icon: 'mail',
    title: 'Hak & Kontak',
    heading: 'Hak Pengguna, Perubahan, dan Kontak Privasi.',
    intro: 'Hak yang dapat Anda gunakan dan cara menghubungi kami.',
    items: [
      {
        title: 'Hak pengguna',
        body: [
          'Anda dapat meminta akses, perbaikan, atau penghapusan data pribadi Anda, sepanjang tidak bertentangan dengan kewajiban administrasi atau hukum yang berlaku.',
        ],
      },
      {
        title: 'Perubahan kebijakan',
        body: ['Kebijakan ini dapat diperbarui sewaktu-waktu. Versi terbaru selalu ditampilkan di halaman ini beserta tanggal pembaruannya.'],
      },
      {
        title: 'Kontak privasi',
        body: ['Pertanyaan terkait privasi dapat dikirim melalui email hello@webbisnismu.id atau WhatsApp (+62) 858-7711-6382.'],
      },
    ],
  },
];

export const termsGroups: LegalGroup[] = [
  {
    id: 'umum',
    icon: 'file',
    title: 'Ketentuan Umum',
    heading: 'Para Pihak dan Ruang Lingkup Layanan.',
    intro: 'Siapa saja yang terikat dan layanan apa yang dicakup.',
    items: [
      {
        title: 'Para pihak',
        body: [
          'Syarat & Ketentuan ini berlaku antara PT Punya Peluang Studio ("WebBisnismu", "kami") dan pihak yang menggunakan layanan kami ("Klien").',
          'Dengan melakukan pemesanan atau pembayaran, Klien dianggap telah membaca dan menyetujui ketentuan ini.',
        ],
      },
      {
        title: 'Ruang lingkup layanan',
        body: [
          'Layanan mencakup pembuatan website (landing page, company profile, toko online, tour & travel, portal berita, website custom) dan pengembangan aplikasi web, sesuai paket atau penawaran yang disepakati.',
        ],
      },
    ],
  },
  {
    id: 'pemesanan',
    icon: 'briefcase',
    title: 'Pemesanan & Pembayaran',
    heading: 'Pemesanan, Pembayaran, dan Harga.',
    intro: 'Alur pemesanan dan ketentuan pembayaran layanan.',
    items: [
      {
        title: 'Pemesanan',
        body: ['Pemesanan dimulai setelah konsultasi dan kesepakatan mengenai jenis website, paket, fitur, serta biaya.'],
      },
      {
        title: 'Pembayaran',
        body: [
          'Setelah detail disepakati, Klien membayar DP 50% sebelum pengerjaan dimulai. Pelunasan dilakukan sebelum website diluncurkan atau diserahkan.',
        ],
      },
      {
        title: 'Harga dan perpanjangan',
        body: [
          'Harga paket tercantum di halaman Harga dan dapat berubah sewaktu-waktu. Perubahan harga tidak berlaku untuk pesanan yang sudah disepakati.',
          'Biaya perpanjangan domain dan hosting berlaku setiap tahun sesuai paket.',
        ],
      },
    ],
  },
  {
    id: 'pengerjaan',
    icon: 'clock',
    title: 'Pengerjaan & Revisi',
    heading: 'Materi, Preview, Revisi, dan Waktu Pengerjaan.',
    intro: 'Hal yang memengaruhi kelancaran proses pengerjaan.',
    items: [
      {
        title: 'Materi dari klien',
        body: [
          'Klien menyediakan materi seperti logo, teks, foto, dan informasi usaha. Klien menjamin materi tersebut sah digunakan dan tidak melanggar hak pihak lain.',
        ],
      },
      {
        title: 'Preview dan revisi',
        body: [
          'Kami menyiapkan preview arah desain di awal. Revisi diberikan sesuai ketentuan paket. Perubahan di luar lingkup yang disepakati dapat dikenakan biaya tambahan.',
        ],
      },
      {
        title: 'Waktu pengerjaan',
        body: [
          'Estimasi waktu dihitung sejak materi lengkap dan DP diterima. Keterlambatan materi atau persetujuan dari Klien dapat memengaruhi jadwal penyelesaian.',
        ],
      },
    ],
  },
  {
    id: 'domain',
    icon: 'globe',
    title: 'Domain, Hosting & Kepemilikan',
    heading: 'Domain, Hosting, dan Kepemilikan Website.',
    intro: 'Ketentuan infrastruktur dan hak atas website.',
    items: [
      {
        title: 'Domain dan hosting',
        body: [
          'Domain dan hosting disediakan sesuai paket untuk tahun pertama. Apabila tidak diperpanjang sebelum masa aktif berakhir, website dapat tidak dapat diakses dan domain dapat dilepas oleh registrar.',
        ],
      },
      {
        title: 'Kepemilikan website',
        body: [
          'Setelah pelunasan, Klien berhak menggunakan website beserta kontennya untuk keperluan usahanya. Komponen pihak ketiga (tema, plugin, pustaka) tetap mengikuti lisensi masing-masing.',
        ],
      },
      {
        title: 'Portofolio',
        body: [
          'Kecuali disepakati lain, kami dapat menampilkan tampilan website Klien sebagai bagian dari portofolio WebBisnismu.',
        ],
      },
    ],
  },
  {
    id: 'dukungan',
    icon: 'support',
    title: 'Dukungan & Tanggung Jawab',
    heading: 'Dukungan Setelah Online dan Batas Tanggung Jawab.',
    intro: 'Bentuk dukungan dan batasan tanggung jawab layanan.',
    items: [
      {
        title: 'Dukungan setelah website online',
        body: ['Kami memberikan bantuan teknis dan pemeliharaan sesuai paket serta masa garansi yang berlaku.'],
      },
      {
        title: 'Batasan tanggung jawab',
        body: [
          'Kami tidak bertanggung jawab atas kerugian akibat penyalahgunaan akses oleh pihak Klien, perubahan yang dilakukan pihak lain, gangguan dari penyedia pihak ketiga, maupun keadaan di luar kendali wajar kami.',
        ],
      },
    ],
  },
  {
    id: 'lainnya',
    icon: 'lock',
    title: 'Pembatalan & Lainnya',
    heading: 'Pembatalan, Perubahan Ketentuan, dan Kontak.',
    intro: 'Ketentuan penutup yang berlaku untuk seluruh layanan.',
    items: [
      {
        title: 'Pembatalan',
        body: [
          'Pembatalan dan pengembalian dana mengikuti kesepakatan tertulis antara kedua pihak, dengan mempertimbangkan pekerjaan yang telah dilakukan.',
        ],
      },
      {
        title: 'Perubahan ketentuan',
        body: ['Ketentuan ini dapat diperbarui sewaktu-waktu. Versi terbaru ditampilkan di halaman ini beserta tanggal pembaruannya.'],
      },
      {
        title: 'Hukum yang berlaku dan kontak',
        body: [
          'Ketentuan ini tunduk pada hukum Republik Indonesia. Pertanyaan dapat disampaikan melalui email hello@webbisnismu.id atau WhatsApp (+62) 858-7711-6382.',
        ],
      },
    ],
  },
];
