export const praktikumIot = {
  title:
    'Perancangan Sistem Embedded & Komunikasi Jaringan Internet of Things (IoT)',
  category: 'AIoT',
  meta: 'Embedded & IoT · 2025–2026',
  // Gambar utama dummy (ganti dengan '/images/iot/cover-iot.jpg' jika foto sudah siap):
  heroImage: '/images/coveriot.png',
  // Teks singkat di kartu halaman utama:
  desc: 'Eksplorasi sistem embedded berbasis ESP32 dan Arduino Uno melalui purwarupa sensor-aktuator (RFID, inframerah, ultrasonik, dan lain sebagainya) serta implementasi berbagai komunikasi nirkabel seperti LoRa dan protokol HTTP.',
  // Teks lengkap setelah klik Detail:
  detailDesc:
    'Melaksanakan serangkaian praktikum dan eksperimen pengembangan sistem Internet of Things (IoT) menggunakan mikrokontroler ESP32 dan Arduino Uno. Kegiatan mencakup perancangan purwarupa otomasi berbasis sensor dan aktuator seperti dispenser air otomatis dengan sensor inframerah, sistem kontrol akses keluar-masuk berbasis RFID, pengukuran jarak dengan sensor ultrasonik, serta kendali indikator LED hingga implementasi arsitektur komunikasi data nirkabel menggunakan modul LoRa dan pertukaran data berbasis protokol HTTP.',
  // Sub-bab Tugas:
  tugas:
    'Merancang rangkaian perangkat keras dan memprogram mikrokontroler (Arduino Uno & ESP32) untuk integrasi berbagai modul sensor (inframerah, ultrasonik, RFID) dan aktuator. Mengimplementasikan serta menguji beragam topologi dan metode komunikasi data IoT, meliputi komunikasi satu arah (one-way point-to-point), komunikasi dua arah (two-way communication), pengiriman dan penerimaan data one-to-many serta many-to-one menggunakan modul LoRa, hingga komunikasi arsitektur client-server menggunakan metode HTTP GET dan HTTP POST.',
  // Daftar gambar lampiran dummy (ganti src dengan file di folder /images/iot/ nanti):
  attachments: [
    {
      src: '/images/dispenser.png',
      caption:
        'Pembuatan Dispenser Air Menggunakan Sensor Inframerah Berbasis IoT',
    },
    {
      src: '/images/led.png',
      caption:
        'Mengontrol LED dengan Mikrokontroler',
    },
    {
      src: '/images/ultrasonik.png',
      caption:
        'Monitoring Jarak Sensor Ultrasonik HC-SR04 Menggunakan ESP32 dan Web Browser',
    },
    {
      src: '/images/manytoone.png',
      caption:
        'Menerima Data dari Beberapa Client (Many to One)',
    },
    {
      src: '/images/lora.png',
      caption:
        'Praktikum LoRa dengan ESP32',
    },
    {
      src: '/images/mqtt.png',
      caption:
        'Praktikum Embedded System Transmisi Data Menggunakan Protokol HTTP dan MQTT',
    },
  ],
};