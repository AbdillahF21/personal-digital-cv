# AF.NOC - Personal Digital CV

Website Personal Digital CV interaktif bertema Network Operations Center (NOC) dan identitas digital rekayasa telekomunikasi. Website ini dirancang untuk menampilkan profil akademik, pengalaman magang dan organisasi, portofolio proyek telekomunikasi serta AIoT, sertifikasi kompetensi, pencapaian, keahlian teknis, riwayat pendidikan, dan konsol kontak profesional.

## Fitur Utama

- Layar Pembuka Interaktif (NOC Boot Intro): Animasi pemuatan sistem dengan indikator progres, log koneksi modul jaringan secara bertahap, serta pemutaran audio pembuka (luar.mp3).
- Kontrol Musik Latar Dua Fase: Peralihan audio otomatis dari layar pembuka menuju musik latar utama (dalam.mp3) saat memasuki halaman CV, dilengkapi tombol mute/unmute cepat di bagian atas layar.
- Engineer Pass 3D Interaktif: Kartu identitas digital yang dapat diklik untuk membalik tampilan dan memindai QR Code menuju profil GitHub serta LinkedIn.
- Telemetri Jaringan Langsung (LINK / PING): Pengukuran latensi koneksi pengunjung secara real-time pada bagian atas halaman.
- Latar Belakang Topologi Mesh: Animasi jaringan berbasis HTML5 Canvas yang menampilkan pergerakan node, pertukaran paket data mikro, dan pancaran sinyal RF.
- Katalog Portofolio dan Kredensial: Navigasi tab untuk Projects, Certificates, Achievements, Skills & Tools, dan Education yang dilengkapi filter kategori (All, Telecom & RF, Network & Web, AIoT) serta jendela detail dan galeri dokumentasi.
- Konsol Kontak dan Unduh CV: Formulir pesan yang terhubung ke Web3Forms, tombol akses cepat ke WhatsApp, Email, GitHub, LinkedIn, serta tombol unduh CV format PDF.

## Teknologi dan AI Tools yang Digunakan

- AI Coding dan Design Tools: Figma AI dan Google Gemini
- Bahasa Pemrograman: HTML5, CSS3, JavaScript (ES6+), TypeScript
- Framework dan Build Tool: React, Vite
- Styling dan Animasi: Tailwind CSS v4, Framer Motion
- Ikon dan Utilitas: Lucide React, qrcode.react, Web3Forms API
- Manajemen Kode dan Hosting: GitHub dan Vercel

## Struktur Direktori Proyek

    portofolio-web2/
    ├── public/
    │   ├── audio/          # Berkas audio latar (luar.mp3 dan dalam.mp3)
    │   ├── files/          # Berkas dokumen CV (PDF)
    │   └── images/         # Foto profil, logo institusi, dan dokumentasi proyek
    ├── src/
    │   ├── components/     # Komponen antarmuka (BootIntro, Navbar, Hero, PortfolioTabs, Modal, Canvas)
    │   ├── data/           # Data modular profil, pengalaman, proyek, sertifikat, dan keahlian
    │   ├── hooks/          # Custom hook telemetri jaringan
    │   ├── utils/          # Pengelola audio latar dua fase (soundEngine.js)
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