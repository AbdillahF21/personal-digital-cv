export const networkMonitoring = {
  title: 'Website Network Monitoring',
  category: 'Network & Web',
  meta: 'PT Indosat Tbk · 2026',
  // Gambar utama yang tampil rata tengah di bawah judul (sebelum penjelasan):
  heroImage: '/images/bersama.png',
  // Teks singkat di kartu halaman utama:
  desc: 'Perancangan UI/UX dan pengembangan Frontend dashboard pemantauan status serta performa infrastruktur jaringan secara real-time pada divisi IT Support.',
  // Teks lengkap setelah klik Detail Arsitektur:
  detailDesc:
    'Pengembangan aplikasi web Network Monitoring sebagai alternatif antarmuka operasional harian tim NOC/IT Technical PT Indosat Ooredoo Hutchison yang lebih modern dan intuitif dibandingkan tampilan bawaan Zabbix. Aplikasi ini memantau kondisi konektivitas (Ping & Packet Loss), beban CPU, penggunaan memori utama, hingga suhu termal (prioritas sensor inlet) pada 38 perangkat jaringan enterprise di wilayah Semarang, DIY, dan cabang regional Jawa Tengah (Kudus, Tegal, Pekalongan, Pemalang, Cilacap, dan Purwokerto).',
  // Sub-bab Tugas (menggantikan Alur Arsitektur):
  tugas:
    'Bertanggung jawab penuh dalam merancang desain antarmuka di Figma serta membangun sisi Frontend menggunakan React.js, Vite, Tailwind CSS, dan TanStack Query. Mengimplementasikan pembaruan data otomatis tiap 30–60 detik dari REST API, panel peringatan kritis terpusat (The Red Zone), filter riwayat grafik dinamis dengan konversi zona waktu UTC ke WIB, pembaruan metadata lokasi perangkat, serta fitur ekspor laporan performa ke format Microsoft Excel (.xlsx).',
  // Daftar gambar lampiran:
  attachments: [
    {
      src: '/images/topologi.jpeg',
      caption: 'Topologi Jaringan & Alur Data Monitoring',
    },
    {
      src: '/images/arsitektur.png',
      caption: 'Arsitektur Sistem Network Monitoring',
    },
    {
      src: '/images/login.png',
      caption: 'Halaman Login',
    },
    {
      src: '/images/dashboard.png',
      caption: 'Halaman Dashboard',
    },
    {
      src: '/images/grafik.png',
      caption: 'Tampilan Grafik Data',
    },
    {
      src: '/images/devicetable.png',
      caption: 'Tampilan Table',
    },
    {
      src: '/images/devicegrid.png',
      caption: 'Tampilan Grid',
    },
    {
      src: '/images/network.png',
      caption: 'Halaman Network',
    },
    {
      src: '/images/memory.png',
      caption: 'Halaman Memory',
    },
    {
      src: '/images/temperature.png',
      caption: 'Halaman Suhu',
    },
    {
      src: '/images/cpu.png',
      caption: 'Halaman CPU',
    },
    {
      src: '/images/excel.png',
      caption: 'Tampilan Laporan Otomatis',
    },
  ],
};