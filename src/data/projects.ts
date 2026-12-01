import { Project } from '../types';

export const projects: Project[] = [
  {
    id: "velora",
    title: "VELORA",
    category: {
      en: "Personal Finance & Investment Management",
      id: "Manajemen Keuangan & Investasi Pribadi"
    },
    platform: "Android App",
    shortDescription: {
      en: "A native Android application for managing daily finances, setting budgets, monitoring net worth, and tracking investment portfolios.",
      id: "Aplikasi Android native untuk mengelola keuangan harian, mengatur anggaran, memantau kekayaan bersih, dan melacak portofolio investasi."
    },
    technologies: ["Kotlin", "Android", "Room Database"],
    status: {
      en: "In Active Development",
      id: "Dalam Pengembangan Aktif"
    },
    thumbnail: "/images/projects/velora.jpg",
    githubUrl: "https://github.com/dmraf512/Velora",
    demoUrl: undefined,
    featured: true,
    details: {
      overview: {
        en: "VELORA is a personal finance application built for Android using Kotlin. It brings transaction tracking, budget management, net worth monitoring, and investment portfolio management into one unified experience.",
        id: "VELORA adalah aplikasi manajemen keuangan pribadi berbasis Android yang dikembangkan menggunakan Kotlin. Aplikasi ini menggabungkan pencatatan transaksi, pengelolaan anggaran, pemantauan kekayaan bersih, dan pengelolaan portofolio investasi dalam satu pengalaman terpadu."
      },
      background: {
        en: "Financial information is often scattered across different applications and records, making it difficult to understand overall financial health. VELORA aims to bring these records together in one accessible place.",
        id: "Informasi keuangan sering tersebar di berbagai aplikasi dan catatan sehingga kondisi keuangan secara keseluruhan sulit dipantau. VELORA hadir untuk menyatukan pencatatan tersebut dalam satu tempat yang mudah diakses."
      },
      objectives: {
        en: "To develop a practical financial management tool that helps users understand their cash flow, organize budgets, and monitor their assets and investments.",
        id: "Mengembangkan alat pengelolaan keuangan yang praktis untuk membantu pengguna memahami arus kas, mengatur anggaran, serta memantau aset dan investasi."
      },
      features: {
        en: [
          "Income and expense recording with transaction categorization.",
          "Budget management and personal financial overview.",
          "Net worth monitoring across cash and investment assets.",
          "Stock and mutual fund portfolio tracking.",
          "Local data persistence using Android Room Database."
        ],
        id: [
          "Pencatatan pemasukan dan pengeluaran berdasarkan kategori transaksi.",
          "Pengelolaan anggaran dan ringkasan kondisi keuangan pribadi.",
          "Pemantauan kekayaan bersih dari aset kas dan investasi.",
          "Pelacakan portofolio saham dan reksa dana.",
          "Penyimpanan data lokal menggunakan Android Room Database."
        ]
      },
      challenges: {
        en: "Structuring financial data and database relationships while maintaining data consistency, handling schema migrations, and keeping the application maintainable as features evolve.",
        id: "Menyusun struktur dan relasi data keuangan dengan menjaga konsistensi data, menangani migrasi skema database, serta memastikan aplikasi tetap mudah dikembangkan seiring bertambahnya fitur."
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
      en: "In Active Development",
      id: "Dalam Pengembangan Aktif"
    },
    thumbnail: "/images/projects/keripik-bawang.jpg",
    githubUrl: "https://github.com/dwiraffi",
    demoUrl: undefined,
    featured: true,
    details: {
      overview: {
        en: "A web-based management system developed to organize made-to-order business orders, monitor production progress, and simplify daily operational records.",
        id: "Sistem manajemen berbasis web untuk mengorganisir pesanan made-to-order, memantau proses produksi, dan menyederhanakan pencatatan operasional harian."
      },
      background: {
        en: "Managing high seasonal demand manually resulted in occasional order mismatches and difficult inventory forecasting for the family food enterprise.",
        id: "Pengelolaan pesanan skala besar secara manual sering kali menimbulkan selisih pencatatan pesanan dan kesulitan dalam estimasi bahan baku."
      },
      objectives: {
        en: "To centralize order records, improve production visibility, and establish a foundation for recipe management and cost-of-goods-sold calculations.",
        id: "Memusatkan pencatatan pesanan, meningkatkan visibilitas proses produksi, serta membangun fondasi untuk pengelolaan resep dan perhitungan harga pokok produksi."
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
  }
];

