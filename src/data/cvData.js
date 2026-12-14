import { networkMonitoring } from './projects/networkMonitoring';
import { aiotApd } from './projects/aiotApd';
import { seluler4g } from './projects/seluler4g';
import { driveTest } from './projects/driveTest';
import { fiberOptik } from './projects/fiberOptik';
import { topologiJaringan } from './projects/topologiJaringan';
import { antenaMikrostrip } from './projects/antenaMikrostrip';
import { praktikumIot } from './projects/praktikumIot';
export { certificates } from './certificates';
export { achievements } from './achievements';
export { coreSkills, languages, toolGroups } from './skillsTools';
export { educationList } from './education';

export const profile = {
  name: 'Abdillah Fattah',
  roles: [
    'Telecommunication & Network Engineer',
    'AIoT & IoT Developer',
    'Frontend Builder',
  ],
  photo: '/images/fotofattah.jpg',
  fallback: '/images/placeholder.svg',
  location: 'Kota Semarang, Jawa Tengah, Indonesia',
  email: 'fattah20.abdillah@gmail.com',
  whatsapp: '6281390657934', // Ganti dengan nomor WhatsApp aktif kamu (format 628xxx)
  cvUrl: '/files/CV-Abdillah-Fattah.pdf', // Sesuaikan jika nama file PDF berbeda
  web3formsKey: '4f17bdec-1a44-4c02-b48a-03354c5d3f68', // Ganti dengan key dari email
  github: 'https://github.com/AbdillahF21', // Ganti dengan link profil GitHub kamu
  linkedin: 'https://www.linkedin.com/in/star-lord-7b6001399?utm_source=share_via&utm_content=profile&utm_medium=member_android', // Ganti dengan link profil LinkedIn kamu
  education: 'Politeknik Negeri Semarang',
  degree: 'Sarjana Terapan Teknik Telekomunikasi',
  period: '2023–Sekarang',
  summary:
    'Mahasiswa Sarjana Terapan Teknik Telekomunikasi Politeknik Negeri Semarang dengan IPK 3.72/4.00. Berpengalaman dalam instalasi, pemeliharaan, dan troubleshooting infrastruktur jaringan (routing, switching, topologi), optimasi & perencanaan teknologi seluler (4G LTE BTS, drive test), instalasi dan pengukuran fiber optik (fusion splicing, OTDR/OPM/OLS), pengembangan sistem AIoT, perancangan antarmuka website, serta aktif dalam organisasi kemasyarakatan.',
  telemetry: [
    ['NODE', 'SEMARANG-ID'],
    ['SIGNAL', '-45 dBm (EXCELLENT)'],
    ['GPA', '3.72/4.00'],
    ['STATUS', 'OPEN TO OPPORTUNITIES'],
  ],
  courses: [
    'Sistem Komunikasi Seluler',
    'Jaringan Komputer',
    'Komunikasi Serat Optik',
    'Sistem Nirkabel',
    'Antena dan Saluran Transmisi',
    'Internet of Things',
    'Teknik Frekuensi Tinggi dan Gelombang Mikro',
    'Teknik Broadcasting',
  ],
};

export const experience = [
  [
    '2026',
    'IT Support Intern',
    'PT Indosat Tbk · Indosat Ooredoo Hutchison Kota Semarang',
    [
      'Mendukung instalasi, pembongkaran, dan pemeliharaan perangkat jaringan kantor.',
      'Melakukan troubleshooting perangkat dan konektivitas jaringan berdasarkan tiket layanan.',
      'Berperan sebagai Frontend Developer dan UI/UX Designer dalam pengembangan Website Network Monitoring.',
    ],
  ],
  [
    '2025',
    'Proyek Sistem Absensi & Deteksi APD Berbasis AIoT',
    'AIoT & Computer Vision',
    [
      'Mengembangkan sistem absensi dan monitoring kepatuhan APD berbasis AIoT secara real-time.',
      'Mengintegrasikan Python (OpenCV), model YOLOv8, dan model AI Edge Impulse untuk deteksi objek otomatis.',
    ],
  ],
  [
    '2025',
    'Optimasi & Perencanaan Jaringan Seluler',
    'Telecom & RF Engineering',
    [
      'Melakukan Drive Test (2G/3G/4G) serta analisis parameter sinyal (RSRP, SINR, RxLev) untuk optimasi coverage menggunakan TEMS Investigation.',
      'Merancang perencanaan kapasitas, analisis blank spot, dan tata letak BTS 4G (Network Planning) menggunakan simulasi Atoll.',
    ],
  ],
  [
    '2024–2025',
    'Instalasi, Pengukuran & Desain Jaringan Fiber Optik',
    'Fiber Optic Engineering',
    [
      'Melakukan penyambungan (Fusion Splicing), terminasi, serta pengukuran kualitas link dan gangguan menggunakan OLS, OTDR, dan OPM.',
      'Merancang desain jaringan akses FTTH dan simulasi performansi sistem komunikasi optik via OptiSystem.',
    ],
  ],
  [
    '2023–Sekarang',
    'Pelatihan Cisco Networking Academy',
    'Network Certification Track',
    [
      'CCNA: DevNet Associate.',
      'CCNA: Enterprise Networking, Security, and Automation (ENSA).',
      'CCNA: Switching, Routing, and Wireless Essentials (SRWE).',
      'CCNA: Linux Unhatched.',
      'CCNA: Introduction to Networks (ITN).',
    ],
  ],
  [
    '2023–2025',
    'Organisasi Karang Taruna Kelurahan Srondol Wetan',
    'Organisasi Kemasyarakatan',
    [
      'Berkolaborasi dalam tim untuk merencanakan dan mengeksekusi kegiatan sosial kemasyarakatan.',
    ],
  ],
];

export const projects = [
  networkMonitoring,
  praktikumIot,
  seluler4g,
  driveTest,
  fiberOptik,
  topologiJaringan,
  antenaMikrostrip,
  aiotApd,
];