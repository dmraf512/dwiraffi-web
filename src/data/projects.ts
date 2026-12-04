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
    thumbnail: "/images/projects/velora.webp",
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
        "/images/projects/velora/dashboard.png",
        "/images/projects/velora/transactions.png",
        "/images/projects/velora/investments.png",
        "/images/projects/velora/reports.png"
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
    thumbnail: "/images/projects/keripik-bawang.webp",
    githubUrl: "https://github.com/dwiraffi",
    demoUrl: undefined,
    featured: true,
    details: {
      overview: {
        en: "A web-based management system developed to support the daily operations of a family-owned food business. It streamlines made-to-order order management, production monitoring, and operational record-keeping through a centralized platform.",
        id: "Sistem manajemen berbasis web yang dikembangkan untuk mendukung operasional harian usaha kuliner keluarga. Aplikasi ini menyederhanakan pengelolaan pesanan made-to-order, pemantauan produksi, dan pencatatan operasional melalui satu platform terpusat."
      },
      background: {
        en: "The family food business previously relied on manual processes to manage customer orders and production records. As order volume increased, this approach created challenges in maintaining accurate records, coordinating production, and estimating raw material requirements.",
        id: "Operasional usaha kuliner keluarga sebelumnya masih mengandalkan proses manual dalam mengelola pesanan pelanggan dan pencatatan produksi. Seiring meningkatnya jumlah pesanan, cara tersebut menimbulkan tantangan dalam menjaga akurasi pencatatan, mengoordinasikan produksi, dan memperkirakan kebutuhan bahan baku."
      },
      objectives: {
        en: "To develop a centralized digital solution that helps the family manage customer orders, improve production visibility, and organize daily business operations. The system also establishes a foundation for recipe management and cost-of-goods-sold (COGS) calculations.",
        id: "Mengembangkan solusi digital terpusat untuk membantu keluarga mengelola pesanan pelanggan, meningkatkan visibilitas proses produksi, dan menata operasional bisnis sehari-hari. Sistem ini juga menjadi fondasi untuk pengelolaan resep dan perhitungan harga pokok produksi (HPP)."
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
        en: "Translating real operational needs into a practical digital system while keeping the interface intuitive and efficient for family members and production staff. The system is designed to simplify everyday tasks without adding unnecessary complexity to existing workflows.",
        id: "Menerjemahkan kebutuhan operasional nyata menjadi sistem digital yang praktis, dengan tetap menjaga antarmuka agar intuitif dan efisien bagi anggota keluarga maupun staf produksi. Sistem dirancang untuk menyederhanakan pekerjaan sehari-hari tanpa menambah kerumitan pada alur kerja yang sudah berjalan."
      },
      screenshots: [
      "/images/projects/keripik-bawang/dashboard.png",
      "/images/projects/keripik-bawang/pesanan.png",
      "/images/projects/keripik-bawang/bahan-baku.png",
      "/images/projects/keripik-bawang/laporan.png"
    ]
    }
  }
];



