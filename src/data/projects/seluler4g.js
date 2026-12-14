export const seluler4g = {
  title: 'Optimasi & Perencanaan Jaringan Seluler',
  category: 'Telecom & RF',
  meta: 'Radio Access Network · 2025',
  // Gambar utama yang tampil rata tengah di bawah judul (sebelum penjelasan):
  heroImage: '/images/rf/coverrf.jpg',
  // Teks singkat di kartu halaman utama (sudah dipisah dari Drive Test):
  desc: 'Pemodelan penempatan BTS, pengaturan parameter antena dan frekuensi, serta simulasi coverage dan performa jaringan seluler 3G dan 4G LTE menggunakan software Atoll.',
  // Teks lengkap setelah klik Detail:
  detailDesc:
    'Melakukan perencanaan dan optimasi jaringan seluler 3G dan LTE menggunakan software Atoll. Kegiatan meliputi pemodelan penempatan BTS, pengaturan parameter antena dan frekuensi, serta analisis cakupan dan kualitas sinyal. Pada jaringan 3G dilakukan penambahan site dan optimasi downtilt untuk memperbaiki coverage, sedangkan pada LTE dilakukan perencanaan BTS dan analisis performa jaringan berdasarkan parameter RSRP, interferensi, dan throughput.',
  // Sub-bab Tugas:
  tugas:
    'Melakukan pemodelan jaringan 3G dan LTE menggunakan Atoll, mengatur parameter BTS dan antena, serta menganalisis coverage berdasarkan RSCP dan RSRP. Melakukan optimasi jaringan 3G melalui penambahan 5 site BTS dan pengaturan mechanical serta electrical downtilt. Pada jaringan LTE, melakukan pengaturan frekuensi Band 3, alokasi otomatis Physical Cell ID (PCI) dan frekuensi, serta simulasi kualitas sinyal, interferensi, dan throughput.',
  // Daftar gambar lampiran (tambahkan screenshot Atoll lainnya di bawah ini):
  attachments: [
    {
      src: '/images/rf/4g.png',
      caption:
        'Proses pemodelan Sebaran Site BTS & Simulasi Coverage Jaringan 4G LTE pada Software Atoll',
    },
    {
      src: '/images/rf/earth4g.jpg',
      caption:
        'Penggunaan Google Earth Pro',
    },
    {
      src: '/images/rf/3g.jpg',
      caption:
        'Peta Perencanaan Jaringan 3G Berdasarkan Persebaran Site dan Azimuth Antena pada Software Atoll',
    },
    // Copy-paste blok di bawah ini untuk menambah gambar ke-2, ke-3, dst.:
    // {
    //   src: '/images/rf/nama-file-2.jpg',
    //   caption: 'Keterangan gambar kedua',
    // },
    // {
    //   src: '/images/rf/nama-file-3.jpg',
    //   caption: 'Keterangan gambar ketiga',
    // },
  ],
};