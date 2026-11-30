import { Project } from '../types';

/**
 * ============================================================================
 * SELECTED PROJECTS
 * ============================================================================
 * Edit, add, or reorder software and technology projects here.
 * Set `featured: true` to spotlight priority projects.
 * Project images should be placed in `public/images/projects/`.
 */
export const projects: Project[] = [
  {
    id: "velora",
    title: "VELORA",
    category: {
      en: "Personal Finance Management",
      id: "Manajemen Keuangan Pribadi"
    },
    platform: "Android App",
    shortDescription: {
      en: "A personal finance management application designed to help users manage transactions, monitor investments, and track their financial position.",
      id: "Aplikasi manajemen keuangan pribadi yang dirancang untuk membantu pengguna mengelola transaksi, memantau portofolio investasi, dan melacak posisi keuangan."
    },
    technologies: ["Kotlin", "Android", "Room Database"],
    status: {
      en: "In Active Development",
      id: "Dalam Pengembangan Aktif"
    },
    thumbnail: "/images/projects/velora.jpg",
    githubUrl: "https://github.com/dwiraffi", // Profile fallback or direct repository
    demoUrl: undefined, // Optional live demo
    featured: true,
    details: {
      overview: {
        en: "VELORA is a native Android application built with modern Kotlin architecture to deliver a seamless, privacy-centric personal finance experience without cloud dependency.",
        id: "VELORA adalah aplikasi Android native yang dibangun dengan arsitektur Kotlin modern untuk memberikan pengalaman pencatatan keuangan pribadi yang aman, mulus, dan menjaga privasi."
      },
      background: {
        en: "Many individuals struggle to maintain consistent financial records due to bloated interfaces and invasive data collection in typical finance apps.",
        id: "Banyak pengguna kesulitan menjaga konsistensi pencatatan finansial akibat antarmuka yang terlalu rumit dan kekhawatiran privasi data pada aplikasi komersial."
      },
      objectives: {
        en: "To create an intuitive, offline-first mobile tool that provides transparent net worth tracking, intuitive expense categorizing, and budget limits.",
        id: "Menciptakan alat seluler offline-first yang intuitif untuk pelacakan kekayaan bersih, kategorisasi pengeluaran, dan manajemen anggaran bulanan."
      },
      features: {
        en: [
          "Offline-first local storage powered by Android Room SQLite database.",
          "Daily transaction categorization with income and expense balances.",
          "Net worth and asset allocation visualization.",
          "Clean, minimalist Material Design 3 interface with dark mode support."
        ],
        id: [
          "Penyimpanan lokal offline-first menggunakan database Android Room SQLite.",
          "Kategorisasi transaksi harian dengan neraca pemasukan dan pengeluaran.",
          "Visualisasi nilai kekayaan bersih dan alokasi aset.",
          "Antarmuka Material Design 3 yang minimalis dan bersih dengan dukungan mode gelap."
        ]
      },
      challenges: {
        en: "Implementing efficient SQLite queries and reactive StateFlow streams for instant chart updates across large transaction histories.",
        id: "Mengoptimalkan kueri SQLite dan aliran StateFlow reaktif agar grafik statistik diperbarui seketika tanpa latensi."
      },
      screenshots: [
        "/images/projects/velora.jpg"
      ]
    }
  },
  {
    id: "keripik-bawang-management",
    title: "Keripik Bawang Management",
    category: {
      en: "Business Management System",
      id: "Sistem Manajemen Usaha"
    },
    platform: "Web Application",
    shortDescription: {
      en: "A web-based management system designed to organize business orders and production records for a family-owned food business.",
      id: "Sistem manajemen berbasis web yang dirancang untuk mengorganisir pesanan bisnis dan catatan produksi harian bagi usaha kuliner keluarga."
    },
    technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vite"],
    status: {
      en: "Completed / Production Ready",
      id: "Selesai / Siap Produksi"
    },
    thumbnail: "/images/projects/keripik-bawang.jpg",
    githubUrl: "https://github.com/dwiraffi",
    demoUrl: undefined,
    featured: true,
    details: {
      overview: {
        en: "A tailored web system replacing manual paper logs with an automated digital workflow for batch ordering, recipe raw material tracking, and fulfillment updates.",
        id: "Sistem web khusus yang menggantikan pencatatan manual berbasis kertas dengan alur kerja digital untuk pesanan batch, pelacakan bahan baku, dan status pengiriman."
      },
      background: {
        en: "Managing high seasonal demand manually resulted in occasional order mismatches and difficult inventory forecasting for the family food enterprise.",
        id: "Pengelolaan pesanan skala besar secara manual sering kali menimbulkan selisih pencatatan pesanan dan kesulitan dalam estimasi bahan baku."
      },
      objectives: {
        en: "To provide real-time status tracking for customer orders, calculate raw material requirements per batch, and record daily production output.",
        id: "Menyediakan pemantauan status pesanan pelanggan secara real-time, kalkulasi kebutuhan bahan baku per batch, dan pencatatan hasil produksi harian."
      },
      features: {
        en: [
          "Order entry and invoice generation with automated total calculation.",
          "Production queue monitoring: pending, preparing, ready, and delivered.",
          "Raw ingredient inventory estimation based on recipe formulas.",
          "Responsive dashboard optimized for both tablets and smartphones in the kitchen."
        ],
        id: [
          "Pencatatan pesanan dan pembuatan nota dengan kalkulasi total otomatis.",
          "Pemantauan antrean produksi: pending, persiapan, siap kirim, dan terkirim.",
          "Estimasi stok bahan baku berdasarkan formula resep keripik.",
          "Dashboard responsif yang nyaman digunakan pada tablet maupun ponsel di area produksi."
        ]
      },
      challenges: {
        en: "Designing a straightforward user interface that can be operated quickly on mobile devices in a fast-paced kitchen environment.",
        id: "Merancang antarmuka sederhana yang mudah dioperasikan secara cepat oleh staf produksi di lingkungan dapur yang sibuk."
      },
      screenshots: [
        "/images/projects/keripik-bawang.jpg"
      ]
    }
  },
  /*{
    id: "networking-laboratory",
    title: "Networking Laboratory",
    category: {
      en: "Networking & Virtualization",
      id: "Jaringan Komputer & Virtualisasi"
    },
    platform: "Virtual Lab",
    shortDescription: {
      en: "A personal networking laboratory for experimenting with network configuration, routing, and connectivity using virtualized environments.",
      id: "Laboratorium jaringan virtual pribadi untuk bereksperimen dengan konfigurasi jaringan, routing dinamis, dan konektivitas menggunakan lingkungan tervirtualisasi."
    },
    technologies: ["MikroTik CHR", "PNETLab", "VirtualBox"],
    status: {
      en: "Ongoing Experimentation",
      id: "Eksperimen Berkelanjutan"
    },
    thumbnail: "/images/projects/network-lab.jpg",
    githubUrl: "https://github.com/dwiraffi",
    demoUrl: undefined,
    featured: true,
    details: {
      overview: {
        en: "An isolated simulation environment simulating realistic enterprise and campus network infrastructures, routing topologies, and security rules.",
        id: "Lingkungan simulasi terisolasi yang mereplikasi infrastruktur jaringan kampus dan korporat, topologi routing bertingkat, serta kebijakan keamanan."
      },
      background: {
        en: "Hands-on networking proficiency requires testing complex protocols, failover mechanisms, and security filtering without risk to physical hardware.",
        id: "Penguasaan jaringan praktis membutuhkan ruang uji coba protokol kompleks, mekanisme redundansi, dan filter keamanan tanpa membebani perangkat fisik."
      },
      objectives: {
        en: "To simulate multi-router configurations, test static and dynamic routing, configure firewall policies, and inspect packet flows with Wireshark.",
        id: "Mensimulasikan topologi multi-router, menguji routing statis dan dinamis, mengonfigurasi aturan firewall, serta menganalisis lalu lintas paket dengan Wireshark."
      },
      features: {
        en: [
          "Multi-node topology with MikroTik Cloud Hosted Routers (CHR).",
          "Inter-VLAN routing, DHCP server setups, and DNS caching.",
          "Firewall filter rules, NAT address translation, and port forwarding.",
          "Traffic capture and deep protocol inspection via Wireshark."
        ],
        id: [
          "Topologi multi-node dengan MikroTik Cloud Hosted Router (CHR).",
          "Routing antar-VLAN, konfigurasi server DHCP, dan DNS cache.",
          "Aturan filter firewall, translasi alamat NAT, dan port forwarding.",
          "Analisis paket mendalam dan pemantauan protokol menggunakan Wireshark."
        ]
      },
      challenges: {
        en: "Allocating CPU and RAM resources efficiently across multiple concurrent virtual router instances in PNETLab and VirtualBox.",
        id: "Mengatur alokasi sumber daya CPU dan RAM secara efisien pada beberapa instance router virtual yang berjalan bersamaan di PNETLab dan VirtualBox."
      },
      screenshots: [
        "/images/projects/network-lab.jpg"
      ]
    }
  }*/
];
