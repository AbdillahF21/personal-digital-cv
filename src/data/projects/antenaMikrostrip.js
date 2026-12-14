export const antenaMikrostrip = {
  title:
    'Perancangan, Fabrikasi & Pengujian Antena Mikrostrip Circular Patch 2,4 GHz',
  category: 'Telecom & RF',
  meta: 'Antenna & RF · 2025',
  // Gambar utama yang tampil rata tengah di bawah judul (sebelum penjelasan):
  heroImage: '/images/antena/coverantena.jpg',
  // Teks singkat di kartu halaman utama:
  desc: 'Perancangan dan simulasi antena mikrostrip circular patch 2,4 GHz menggunakan CST Studio Suite, dilanjutkan fabrikasi PCB (transfer desain & etching) serta pengujian penerimaan sinyal WiFi.',
  // Teks lengkap setelah klik Detail:
  detailDesc:
    'Merancang dan merealisasikan antena mikrostrip circular patch untuk penerimaan sinyal WiFi pada frekuensi 2,4 GHz. Proyek meliputi perancangan dan simulasi antena menggunakan CST Studio Suite, fabrikasi antena pada PCB melalui proses transfer desain dan etching, serta pengujian untuk mengevaluasi kemampuan antena dalam menerima sinyal WiFi.',
  // Sub-bab Tugas:
  tugas:
    'Bertanggung jawab secara individu dalam merancang model antena mikrostrip circular patch menggunakan CST Studio Suite, mulai dari pemodelan geometri hingga simulasi parameter antena. Bersama anggota kelompok, melakukan fabrikasi antena melalui proses transfer desain ke PCB, etching menggunakan larutan HCl, H₂O₂, dan air, serta pemasangan konektor SMA. Melakukan pengujian antena menggunakan Spectrum Analyzer, WiFi Analyzer, dan inSSIDer untuk menganalisis penerimaan sinyal serta membandingkan performanya dengan antena internal dan antena eksternal.',
  // Daftar gambar lampiran (tambahkan foto fabrikasi/pengujian lainnya dari folder /images/antena/ di bawah ini):
  attachments: [
    {
      src: '/images/antena/desainantena.jpg',
      caption:
        'Proses Pemodelan Geometri dan Simulasi Antena Mikrostrip Circular Patch 2,4 GHz di CST Studio Suite',
    },
    {
      src: '/images/antena/toner.jpg',
      caption:
        'Proses Transfer Desain dengan Metode Toner',
    },
    {
      src: '/images/antena/setrika.jpg',
      caption:
        'Proses Transfer Desain dengan Metode Setrika',
    },
    {
      src: '/images/antena/etching.jpg',
      caption:
        'Proses Etching PCB',
    },
    {
      src: '/images/antena/pcb.jpg',
      caption:
        'Proses Pemasangan dan Penyolderan Konektor pada Antena',
    },
    {
      src: '/images/antena/hasil1.jpg',
      caption:
        'Hasil VSWR dengan Perangkat VNA',
    },
    {
      src: '/images/antena/hasil2.jpg',
      caption:
        'Proses Pengujian dengan Software Inssider',
    },
    {
      src: '/images/antena/pengujian1.jpg',
      caption:
        'Proses Pengujian Antena Microstrip Circular Patch',
    },
    {
      src: '/images/antena/pengujian2.png',
      caption:
        'Proses Pengujian dengan Osiloskop untuk Melihat Spektrum',
    },
    // Copy-paste blok di bawah ini untuk menambah lampiran foto fabrikasi atau hasil pengukuran:
    // {
    //   src: '/images/antena/nama-file-2.jpg',
    //   caption: 'Keterangan gambar kedua',
    // },
  ],
};