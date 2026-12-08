export const filters = [
  { id: 'all', name: 'Semua Proyek', icon: 'folder' },
]

export const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Platform e-commerce modern dengan sistem pembayaran terintegrasi, dashboard admin, dan pengalaman pengguna yang responsif.',
    image: '/images/porto/ecommerce.jpeg',
    category: 'web',
    status: 'Selesai',
    color: '#06b6d4',
    tags: ['E-Commerce', 'Midtrans', 'Rajaongkir', 'O2AuthGoogle'],
    technologies: [
      { name: 'Laravel', icon: '🟢' },
      { name: 'Node.js', icon: '🟩' },
      { name: 'MySQL', icon: '🍃' },
      { name: 'Bootstrap', icon: '🎨' }
    ],
    liveUrl: 'https://salad-shake.victorycode.id/',
    codeUrl: 'https://lynk.id/giegi/gd5zvrygqgqr'
  },
  {
    id: 2,
    title: 'Point Of Sale (POS)',
    description: 'Aplikasi manajemen kasir dan penjualan barang kolaboratif dengan midtrans, notifikasi real-time, dan laporan penjualan.',
    image: '/images/porto/kasir.jpeg',
    category: 'web',
    status: 'Selesai',
    color: '#8b5cf6',
    tags: ['Produksi', 'Real-time', 'Pembayaran', 'Laporan'],
    technologies: [
      { name: 'Laravel', icon: '⚛️' },
      { name: 'MySQL', icon: '🔥' },
      { name: 'Livewire', icon: '🔷' },
      { name: 'Bootstrap', icon: '📱' }
    ],
    liveUrl: '#',
    codeUrl: 'https://lynk.id/giegi/gd5zvrygqgqr'
  },
  {
    id: 3,
    title: 'Mekar Budaya',
    description: 'Aplikasi company profile untuk salah satu organisasi di Lembang dengan dashboard analitik.',
    image: '/images/porto/mekarbudaya.png',
    category: 'web',
    status: 'Selesai',
    color: '#ec4899',
    tags: ['Company Profile', 'Organisasi', 'Responsive'],
    technologies: [
      { name: 'React' },
      { name: 'Laravel' },
      { name: 'MySQL' },
      { name: 'Tailwind' }
    ],
    liveUrl: 'https://mekar-budaya.com/',
    codeUrl: '#'
  },
  {
    id: 4,
    title: 'Website Perpustakaan Digital',
    description: 'Website perpustakaan digital untuk mengelola buku, peminjaman, dan pengembalian buku secara digital.',
    image: '/images/porto/perpustakaan.png',
    category: 'fullstack',
    status: 'In Development',
    color: '#10b981',
    tags: ['Digital', 'Management', 'Sistem'],
    technologies: [
      { name: 'Vue.js', icon: '⏭️' },
      { name: 'Express', icon: '🚂' },
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'Tailwind', icon: '📈' }
    ],
    liveUrl: '#',
    codeUrl: 'https://github.com/Aslamdota/BE_library'
  },
  {
    id: 5,
    title: 'Sidesa Digital',
    description: 'Sistem informasi pelayanan desa untuk pengajuan surat secara digital.',
    image: '/images/porto/suratdesa.png',
    category: 'web',
    status: 'Selesai',
    color: '#f59e0b',
    tags: ['Organisasi', 'Masyarakat', 'Digital'],
    technologies: [
      { name: 'Vue.js', icon: '🟩' },
      { name: 'Express.js', icon: '🐍' },
      { name: 'MongoDB', icon: '🔌' },
      { name: 'Tailwind', icon: '🐳' }
    ],
    liveUrl: 'https://surat-desa.vercel.app/',
    codeUrl: '#'
  },
  {
    id: 6,
    title: 'Wedding Organizer',
    description: 'Company profile untuk wedding organizer Elenio Wedding Planner dengan desain elegan.',
    image: '/images/porto/wedding.png',
    category: 'web',
    status: 'Selesai',
    color: '#3b82f6',
    tags: ['Company Profile', 'Wedding', 'Elegant'],
    technologies: [
      { name: 'Vue.js', icon: '🟢' },
      { name: 'Tailwind', icon: '🐬' },
    ],
    liveUrl: 'https://elenio-wp.vercel.app/',
    codeUrl: '#'
  },
  {
    id: 7,
    title: 'Pembayaran Listrik',
    description: 'Sistem informasi yang mengelola pembayaran token listrik dengan integrasi PLN.',
    image: '/images/porto/pln.jpeg',
    category: 'fullstack',
    status: 'Selesai',
    color: '#3b82f6',
    tags: ['Pembayaran', 'PLN', 'Digital'],
    technologies: [
      { name: 'Codeigniter', icon: '🟢' },
      { name: 'MySQL', icon: '🐬' },
      { name: 'Bootstrap', icon: '🎨' },
    ],
    liveUrl: '#',
    codeUrl: 'https://github.com/username/lms-system'
  },
  {
    id: 8,
    title: 'Film App',
    description: 'Website yang berintegrasi dengan REST API film lengkap dan detail informasi.',
    image: '/images/porto/filmap.png',
    category: 'fullstack',
    status: 'Selesai',
    color: '#3b82f6',
    tags: ['Film', 'API', 'Entertainment'],
    technologies: [
      { name: 'Laravel', icon: '🟢' },
      { name: 'Vue.js', icon: '🐬' },
      { name: 'Tailwind', icon: '🎨' },
    ],
    liveUrl: '#',
    codeUrl: 'https://github.com/muhammadregi12/film-app.git'
  },
  {
    id: 9,
    title: 'Arisan Digital',
    description: 'Sistem informasi untuk pengelolaan arisan secara digital dan transparan.',
    image: '/images/porto/arisan.png',
    category: 'web',
    status: 'In Development',
    color: '#f59e0b',
    tags: ['Organisasi', 'Masyarakat', 'Transparansi'],
    technologies: [
      { name: 'Vue.js', icon: '🟩' },
      { name: 'Laravel', icon: '🐍' },
      { name: 'Tailwind', icon: '🔌' },
      { name: 'MySQL', icon: '🐳' },
      { name: 'Blockchain', icon: '🐳' },
      { name: 'Solidity', icon: '🐳' }
    ],
    liveUrl: 'https://tubes-fe-three.vercel.app/',
    codeUrl: '#'
  },
  {
    id: 10,
    title: 'OBC Compro',
    description: 'Company profile untuk OBC yang menampilkan profil organisasi, layanan, informasi perusahaan, dan identitas visual secara modern serta responsif.',
    image: '/images/porto/obc-compro.png',
    category: 'web',
    status: 'Selesai',
    color: '#06b6d4',
    tags: ['Company Profile', 'OBC', 'Responsive'],
    technologies: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Express.js' },
      { name: 'MySQL' }
    ],
    liveUrl: '#',
    codeUrl: '#'
  },
  {
    id: 11,
    title: 'OBC Sport',
    description: 'Platform olahraga OBC untuk penyewaan lapangan, pengelolaan jadwal dan informasi fasilitas sport secara digital serta mudah diakses.',
    image: '/images/porto/obc-sport.png',
    category: 'web',
    status: 'Selesai',
    color: '#10b981',
    tags: ['Sport', 'Booking Lapangan', 'OBC'],
    technologies: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Express.js' },
      { name: 'MySQL' }
    ],
    liveUrl: '#',
    codeUrl: '#'
  },
  {
    id: 12,
    title: 'SatuData',
    description: 'Sistem pengelolaan rekam medis terintegrasi yang memungkinkan pasien mengelola, menyimpan, memperbarui, dan membagikan data kesehatan serta riwayat rekam medis mereka secara aman. Sistem dilengkapi chatbot AI untuk membantu pencarian dan penjelasan informasi kesehatan, smart contract untuk pencatatan data digital, serta integrasi MetaMask untuk autentikasi dompet blockchain.',
    image: '/images/porto/satu-data.png',
    category: 'fullstack',
    status: 'In Development',
    color: '#8b5cf6',
    tags: ['Rekam Medis', 'Chatbot AI', 'Blockchain'],
    technologies: [
      { name: 'Next.js' },
      { name: 'Express.js' },
      { name: 'MySQL' },
      { name: 'Chatbot AI' },
      { name: 'Solidity' },
      { name: 'MetaMask' }
    ],
    liveUrl: '#',
    codeUrl: '#'
  },
]
