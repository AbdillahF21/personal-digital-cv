export const aiotApd = {
  title: 'Sistem Absensi & Deteksi APD Berbasis AIoT',
  category: 'AIoT',
  meta: 'Computer Vision · 2025',
  // Gambar utama yang tampil rata tengah di bawah judul (sebelum penjelasan):
  heroImage: '/images/aiot/coveraiot.jpeg',
  // Teks singkat di kartu halaman utama:
  desc: 'Sistem absensi terintegrasi dan deteksi kepatuhan Alat Pelindung Diri (APD) otomatis menggunakan Python (OpenCV), model YOLOv8, dan Edge Impulse secara real-time.',
  // Teks lengkap setelah klik Detail:
  detailDesc:
    'Pengembangan sistem absensi cerdas berbasis AIoT (Artificial Intelligence of Things) untuk memvalidasi kelengkapan Alat Pelindung Diri (APD) pekerja secara real-time. Sistem ini mengintegrasikan pembacaan identitas kartu RFID dan pengambilan citra berbasis mikrokontroler (ESP32 & ESP32-CAM) dengan pemrosesan Computer Vision (YOLOv8) serta dashboard pemantauan berbasis web (PHP & MySQL). Melalui otomatisasi ini, sistem mampu mencatat kehadiran sekaligus memastikan kepatuhan penggunaan helm dan rompi keselamatan secara akurat guna meminimalkan risiko kecelakaan kerja.',
  // Sub-bab Tugas:
  tugas:
    'Bertanggung jawab dalam perancangan arsitektur perangkat keras (hardware) dan pengembangan model kecerdasan buatan. Melakukan analisis dan pemilihan komponen elektronik yang sesuai (ESP32, ESP32-CAM, RFID RC522, serta indikator LED dan Buzzer), merancang skematik rangkaian hingga layout PCB menggunakan EasyEDA, serta mengelola proses training model Computer Vision berbasis Python dan arsitektur YOLOv8 hingga menghasilkan bobot model siap pakai (best.pt) untuk diintegrasikan ke dalam sistem.',
  // Daftar gambar lampiran (tambahkan gambar lain dari folder /images/aiot/ di bawah ini):
  attachments: [
    {
      src: '/images/aiot/aiotsistem.jpeg',
      caption:
        'Arsitektur & Integrasi Sistem Absensi dan Deteksi APD Berbasis AIoT',
    },
     {
      src: '/images/aiot/lengkap.jpeg',
      caption:
        'Hasil Pengujian',
    },
     {
      src: '/images/aiot/kurang.jpeg',
      caption:
        'Hasil Pengujian',
    },
    {
      src: '/images/aiot/desain.jpeg',
      caption:
        'Diagram Skematik',
    },
    {
      src: '/images/aiot/pcb.jpeg',
      caption:
        'Layout PCB',
    },
     {
      src: '/images/aiot/hardwareluar.jpeg',
      caption:
        'Hasil Produk',
    },
     {
      src: '/images/aiot/hardwaredalam.jpeg',
      caption:
        'Komponen Perangkat Keras',
    },
    // Copy-paste blok di bawah ini untuk menambah gambar ke-2, ke-3, dst.:
    // {
    //   src: '/images/aiot/nama-file-2.jpeg',
    //   caption: 'Keterangan gambar kedua',
    // },
    // {
    //   src: '/images/aiot/nama-file-3.jpeg',
    //   caption: 'Keterangan gambar ketiga',
    // },
  ],
};