export const coreSkills = [
  {
    title: 'Telecom & RF Engineering',
    icon: 'radio',
    points: [
      'Perencanaan & pemodelan site BTS 3G dan 4G LTE (coverage, frekuensi Band 3, dan alokasi PCI).',
      'Pengukuran Drive Test (2G/3G/4G) serta analisis KPI sinyal (RSRP, SINR, RxLev, RSRQ, dan Throughput).',
      'Optimasi antena (mechanical & electrical downtilt) serta identifikasi poor coverage dan badspot.',
      'Analisis propagasi nirkabel, saluran transmisi, dan arsitektur sistem komunikasi seluler.',
    ],
  },
  {
    title: 'Optical Fiber & Transmission',
    icon: 'cable',
    points: [
      'Penyambungan kabel serat optik (Fusion Splicing) dan terminasi konektor.',
      'Pengujian kualitas link, redaman, dan titik gangguan menggunakan OTDR, OPM, dan OLS.',
      'Perancangan topologi jaringan akses FTTH (OLT, ODF, ODC, ODP, roset, hingga ONT).',
      'Simulasi link budget serta analisis pengaruh variasi modulasi dan redaman splitter.',
    ],
  },
  {
    title: 'Enterprise Networking & IoT',
    icon: 'network',
    points: [
      'Konfigurasi Routing, Switching, VLAN, OSPF, NAT, dan keamanan jaringan (Cisco IOS).',
      'Instalasi, pemeliharaan, dan troubleshooting perangkat serta konektivitas jaringan operasional.',
      'Perancangan skematik rangkaian hingga layout PCB mikrokontroler (ESP32, ESP32-CAM, RFID).',
      'Integrasi sensor, aktuator, dan sistem monitoring berbasis Internet of Things (IoT).',
    ],
  },
  {
    title: 'Frontend & Computer Vision',
    icon: 'code',
    points: [
      'Perancangan antarmuka UI/UX dashboard operasional NOC dan sistem monitoring real-time.',
      'Pengembangan aplikasi web interaktif berbasis komponen modern dan integrasi REST API.',
      'Pengolahan citra digital dan pelatihan model deteksi objek berbasis Computer Vision.',
      'Otomatisasi konversi zona waktu data log dan ekspor laporan performa jaringan (.xlsx).',
    ],
  },
];

export const languages = [
  {
    name: 'Bahasa Indonesia',
    level: 'Fasih (Native)',
    flag: 'id',
  },
  {
    name: 'Bahasa Inggris',
    level: 'Intermediate',
    flag: 'en',
  },
];

export const toolGroups = [
  {
    group: 'Web Development, AI & UI/UX',
    items: [
      { name: 'React', tag: 'Frontend UI', code: 'Re', logo: '/images/tools/React.svg', accent: 'text-cyan-300 border-cyan-500/40' },
      { name: 'Tailwind CSS', tag: 'Styling', code: 'Tw', logo: '/images/tools/tailwind.svg', accent: 'text-sky-300 border-sky-500/40' },
      { name: 'TanStack Query', tag: 'Data Sync', code: 'TQ', logo: '/images/tools/tanstack.svg', accent: 'text-amber-300 border-amber-500/40' },
      { name: 'Vite', tag: 'Build Tool', code: 'Vi', logo: '/images/tools/vite.svg', accent: 'text-purple-300 border-purple-500/40' },
      { name: 'Python', tag: 'AI & Script', code: 'Py', logo: '/images/tools/python.svg', accent: 'text-yellow-300 border-yellow-500/40' },
      { name: 'OpenCV', tag: 'Vision', code: 'CV', logo: '/images/tools/opencv.svg', accent: 'text-emerald-300 border-emerald-500/40' },
      { name: 'YOLOv8', tag: 'Detection', code: 'YL', logo: '/images/tools/yolo.svg', accent: 'text-blue-300 border-blue-500/40' },
      { name: 'Figma', tag: 'UI/UX Design', code: 'Fg', logo: '/images/tools/figma.svg', accent: 'text-pink-300 border-pink-500/40' },
      { name: 'VS Code', tag: 'IDE', code: 'VS', logo: '/images/tools/vscode.svg', accent: 'text-sky-400 border-sky-500/40' },
      { name: 'MS Office', tag: 'Docs & Excel', code: 'Of', logo: '/images/tools/office.svg', accent: 'text-orange-300 border-orange-500/40' },
    ],
  },
  {
    group: 'Networking, Hardware & Embedded IoT',
    items: [
      { name: 'Cisco Packet Tracer', tag: 'Network Sim', code: 'PT', logo: '/images/tools/cisco.png', accent: 'text-cyan-300 border-cyan-500/40' },
      { name: 'Zabbix', tag: 'Monitoring', code: 'Zb', logo: '/images/tools/zabbix.svg', accent: 'text-rose-300 border-rose-500/40' },
      { name: 'Arduino IDE', tag: 'Embedded', code: 'Ar', logo: '/images/tools/arduino.svg', accent: 'text-teal-300 border-teal-500/40' },
      { name: 'EasyEDA', tag: 'PCB Design', code: 'ED', logo: '/images/tools/easyeda.svg', accent: 'text-indigo-300 border-indigo-500/40' },
      { name: 'Edge Impulse', tag: 'TinyML', code: 'EI', logo: '/images/tools/edgeimpulse.svg', accent: 'text-emerald-300 border-emerald-500/40' },
    ],
  },
  {
    group: 'Telecom RF & Fiber Optic Lab',
    items: [
      { name: 'Atoll', tag: 'RF Planning', code: 'AT', logo: '/images/tools/atol.jpeg', accent: 'text-cyan-300 border-cyan-500/40' },
      { name: 'TEMS Investigation', tag: 'Drive Test', code: 'TM', logo: '/images/tools/tems.jpeg', accent: 'text-emerald-300 border-emerald-500/40' },
      { name: 'G-NetTrack Lite', tag: 'RF Logging', code: 'GN', logo: '/images/tools/gnet.png', accent: 'text-lime-300 border-lime-500/40' },
      { name: 'Google Earth', tag: 'Geo Plot', code: 'GE', logo: '/images/tools/earth.svg', accent: 'text-sky-300 border-sky-500/40' },
      { name: 'OptiSystem', tag: 'FTTH Sim', code: 'OS', logo: '/images/tools/optisystem.jpg', accent: 'text-amber-300 border-amber-500/40' },
      { name: 'OTDR', tag: 'Optical Lab', code: 'FO', logo: '/images/tools/otdr.jpg', accent: 'text-teal-300 border-teal-500/40' },
      { name: 'OPM', tag: 'Optical Lab', code: 'FO', logo: '/images/tools/opm.jpeg', accent: 'text-teal-300 border-teal-500/40' },
      { name: 'OLS', tag: 'Optical Lab', code: 'FO', logo: '/images/tools/ols.jpg', accent: 'text-teal-300 border-teal-500/40' },
      { name: 'VFL', tag: 'Optical Lab', code: 'FO', logo: '/images/tools/vfl.jpeg', accent: 'text-teal-300 border-teal-500/40' },
      { name: 'Fusion Splicer', tag: 'Splicing', code: 'FS', logo: '/images/tools/splicer.jpg', accent: 'text-cyan-300 border-cyan-500/40' },
    ],
  },
];