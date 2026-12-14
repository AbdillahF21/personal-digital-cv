export const driveTest = {
  title: 'Drive Test & Analisis Kualitas Jaringan Seluler',
  category: 'Telecom & RF',
  meta: 'Drive Test & RF · 2025',
  // Gambar utama yang tampil rata tengah di bawah judul (sebelum penjelasan):
  heroImage: '/images/dt/dt.png',
  // Teks singkat di kartu halaman utama:
  desc: 'Pengukuran dan analisis performa jaringan seluler 2G, 3G, dan 4G menggunakan TEMS Investigation, G-NetTrack Lite, dan Google Earth untuk evaluasi coverage dan kualitas sinyal.',
  // Teks lengkap setelah klik Detail:
  detailDesc:
    'Melakukan pengukuran dan analisis performa jaringan seluler 2G, 3G, dan 4G melalui kegiatan drive test di lingkungan Politeknik Negeri Semarang dan analisis log menggunakan TEMS Investigation. Pengujian mencakup evaluasi kekuatan sinyal, kualitas jaringan, serta identifikasi permasalahan coverage dan konektivitas berdasarkan parameter jaringan di setiap teknologi.',
  // Sub-bab Tugas:
  tugas:
    'Melakukan pengukuran jaringan 4G operator XL menggunakan G-NetTrack Lite di lingkungan Polines, mencatat parameter RSRP dan memvisualisasikan hasil pengukuran melalui Google Earth. Mengolah dan menganalisis data drive test 2G, 3G, dan 4G menggunakan TEMS Investigation, meliputi parameter RxLev, RxQual, RSCP, Ec/No, RSRP, RSRQ, RSSI, CQI, dan Throughput. Mengidentifikasi permasalahan jaringan seperti poor coverage, quality badspot, handover, dropped call, dan blocked call.',
  // Daftar gambar lampiran (tambahkan foto drive test lainnya dari folder /images/dt/ di bawah ini):
  attachments: [
    {
      src: '/images/dt/rute.jpg',
      caption:
        'Visualisasi Rute Pengukuran Drive Test & Sebaran Parameter Sinyal di Lingkungan Politeknik Negeri Semarang',
    },
    {
      src: '/images/dt/gnet.jpg',
      caption:
        'Hasil Monitoring Parameter Kualitas Jaringan 4G Menggunakan Aplikasi G-NetTrack Lite',
    },
    {
      src: '/images/dt/dt3g.png',
      caption:
        'Proses Aktivasi PDP Context pada Jaringan 3G Menggunakan TEMS Investigation',
    },
    // Copy-paste blok di bawah ini untuk menambah gambar ke-2, ke-3, dst.:
    // {
    //   src: '/images/dt/nama-file-2.jpg',
    //   caption: 'Keterangan gambar kedua',
    // },
    // {
    //   src: '/images/dt/nama-file-3.jpg',
    //   caption: 'Keterangan gambar ketiga',
    // },
  ],
};