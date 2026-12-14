export const topologiJaringan = {
  title: 'Perancangan Topologi Jaringan Komputer Antar Gedung',
  category: 'Telecom & RF',
  meta: 'Cisco Packet Tracer · 2025',
  // Gambar utama yang tampil rata tengah di bawah judul (sebelum penjelasan):
  heroImage: '/images/jarkom/desainawal.jpg',
  // Teks singkat di kartu halaman utama:
  desc: 'Perancangan infrastruktur jaringan LAN, WLAN, dan WAN terintegrasi antar gedung di Politeknik Negeri Semarang menggunakan Cisco Packet Tracer.',
  // Teks lengkap setelah klik Detail:
  detailDesc:
    'Merancang infrastruktur jaringan komputer terintegrasi yang menghubungkan Gedung Sekolah B, Lab Telekomunikasi Timur, dan Lab Telekomunikasi Barat Politeknik Negeri Semarang. Perancangan menggunakan Cisco Packet Tracer dengan menerapkan konsep jaringan LAN, WLAN, dan WAN serta arsitektur High Availability untuk mendukung konektivitas antar gedung yang stabil dan memiliki jalur cadangan.',
  // Sub-bab Tugas:
  tugas:
    'Bertanggung jawab dalam merancang dan menyusun topologi jaringan menggunakan Cisco Packet Tracer, meliputi penempatan perangkat router, switch, access point, server, dan end device. Membuat desain topologi logikal dan fisik untuk ketiga gedung, termasuk koneksi antar-router dengan topologi segitiga sebagai jalur redundansi serta koneksi ke ISP menggunakan dual link fiber optik.',
  // Daftar gambar lampiran (tambahkan foto topologi lainnya dari folder /images/jarkom/ di bawah ini):
  attachments: [
    {
      src: '/images/jarkom/desainakhir.jpg',
      caption:
        'Desain Topologi — Arsitektur Redundansi Segitiga Antar-Router & Dual-Link Fiber Optik ke ISP Dilengkapi Perangkat Client',
    },
    {
      src: '/images/jarkom/apluar.jpg',
      caption:
        'Pemetaan Persebaran Access Point dan Area Cakupan Jaringan Nirkabel pada Gedung Politeknik Negeri Semarang',
    },
    {
      src: '/images/jarkom/apdalam.jpg',
      caption:
        'Pemetaan Persebaran Access Point dan Cakupan Jaringan Nirkabel pada Lab Telkom Barat Menggunakan Cisco Packet Tracer',
    },
    // Copy-paste blok di bawah ini untuk menambah lampiran gambar lainnya:
    // {
    //   src: '/images/jarkom/nama-file-2.jpg',
    //   caption: 'Keterangan gambar kedua',
    // },
  ],
};