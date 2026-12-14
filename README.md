Nama: Abdillah Fattah
Kelas: TE-4B
NIM: 4.31.23.1.01

# AF.NOC - Personal Digital CV

Website Personal Digital CV interaktif bertema Network Operations Center (NOC) dan identitas digital telekomunikasi. Website ini dibuat untuk menampilkan profil akademik, pengalaman magang dan organisasi, portofolio proyek rekayasa telekomunikasi serta AIoT, sertifikasi, pencapaian, keahlian teknis, riwayat pendidikan, dan kontak profesional.

## Fitur Utama

- Engineer Pass 3D Interaktif: Kartu identitas digital yang dapat diklik untuk membalik tampilan dan memindai QR Code menuju profil GitHub serta LinkedIn.
- Telemetri Jaringan (LINK / PING): Indikator latensi koneksi pengunjung secara langsung pada bagian awal halaman.
- Latar Belakang Topologi Mesh: Animasi jaringan berbasis HTML5 Canvas yang menampilkan pergerakan node, pertukaran paket data mikro, dan pancaran sinyal RF secara halus.
- Katalog Portofolio dan Kredensial: Navigasi tab untuk Projects, Certificates, Achievements, Skills & Tools, dan Education yang dilengkapi filter kategori (All, Telecom & RF, Network & Web, AIoT) serta jendela detail beserta galeri dokumentasi.
- Konsol Kontak Langsung: Formulir pengiriman pesan yang terhubung ke Web3Forms, dilengkapi tombol akses cepat menuju WhatsApp, Email, GitHub, dan LinkedIn.
- Unduh Berkas CV dan Desain Responsif: Mendukung pengunduhan CV format PDF langsung dari navigasi atas serta menyesuaikan tampilan pada layar desktop maupun smartphone.

## Teknologi yang Digunakan

- Bahasa Pemrograman: HTML5, CSS3, JavaScript (ES6+), TypeScript
- Framework dan Build Tool: React, Vite
- Styling dan Animasi: Tailwind CSS v4, Framer Motion
- Ikon dan Utilitas: Lucide React, qrcode.react, Web3Forms API
- Manajemen Kode dan Hosting: GitHub dan Vercel

## Struktur Direktori Proyek

    portofolio-web2/
    ├── public/
    │   ├── files/          # Berkas dokumen CV (PDF)
    │   └── images/         # Foto profil, logo institusi, dan dokumentasi proyek
    ├── src/
    │   ├── components/     # Komponen antarmuka (Navbar, Hero, PortfolioTabs, Modal, Canvas)
    │   ├── data/           # Data modular profil, pengalaman, proyek, sertifikat, dan keahlian
    │   ├── hooks/          # Custom hook telemetri jaringan
    │   └── index.css       # Konfigurasi gaya tampilan dan animasi
    ├── index.html          # Struktur halaman utama dan metadata
    ├── package.json        # Daftar dependensi dan skrip proyek
    └── README.md           # Dokumentasi proyek

## Cara Menjalankan di Komputer Lokal

1. Clone repository ini ke komputer lokal:

    git clone https://github.com/AbdillahF21/personal-digital-cv.git
    cd personal-digital-cv

2. Instal seluruh dependensi proyek:

    npm install

3. Jalankan server pengembangan lokal:

    npm run dev

4. Buka alamat lokal yang muncul di terminal (umumnya http://localhost:5173) melalui browser.