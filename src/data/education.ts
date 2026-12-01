import { Education } from '../types';

/**
 * ============================================================================
 * EDUCATION HISTORY
 * ============================================================================
 * Edit or add your academic institutions, degrees, and majors here.
 */
export const educationList: Education[] = [
  {
    id: "edu-ums",
    institution: "Universitas Muhammadiyah Surakarta",
    degree: {
      en: "Bachelor of Computer Science (S.Kom.) Candidate",
      id: "Sarjana Komputer (S.Kom.) - Sedang Berjalan"
    },
    major: {
      en: "Informatics Engineering",
      id: "Teknik Informatika"
    },
    location: {
      en: "Surakarta, Indonesia",
      id: "Surakarta, Indonesia"
    },
    startYear: "2025",
    endYear: "Now", // Current ongoing study
    description: {
    en: "Pursuing Informatics Engineering with a focus on computer networking, cybersecurity, artificial intelligence, and modern software development.",
    id: "Mendalami Teknik Informatika dengan fokus pada jaringan komputer, keamanan siber, kecerdasan buatan, dan pengembangan perangkat lunak modern."
  },
  achievements: {
    en: [
      "Continuously developing technical skills through independent learning and hands-on projects.",
      "Exploring computer networking, cybersecurity, and artificial intelligence through practical implementations.",
      "Building projects involving web technologies, data science, and software development."
    ],
    id: [
      "Terus mengembangkan keterampilan teknis melalui pembelajaran mandiri dan proyek praktis.",
      "Mengeksplorasi jaringan komputer, keamanan siber, dan kecerdasan buatan melalui implementasi langsung.",
      "Mengembangkan proyek yang mencakup teknologi web, data science, dan rekayasa perangkat lunak."
    ]
  }
  },
  {
    id: "edu-smk-bhakti-persada",
    institution: "SMK Bhakti Persada",
    degree: {
      en: "Vocational High School",
      id: "Sekolah Menengah Kejuruan (SMK)"
    },
    major: {
      en: "Computer and Network Engineering",
      id: "Teknik Komputer dan Jaringan"
    },
    location: {
      en: "Bekasi, Indonesia",
      id: "Bekasi, Indonesia"
    },
    startYear: "2022",
    endYear: "2025",
    description: {
      en: "Studied Computer and Network Engineering, developing foundational skills in computer hardware, network administration, troubleshooting, and network security.",
      id: "Mempelajari Teknik Komputer dan Jaringan dengan mengembangkan keterampilan dasar dalam perangkat keras komputer, administrasi jaringan, troubleshooting, dan keamanan jaringan."
    },
    achievements: {
      en: [
        "Achieved 1st Rank in Academic Performance and Computer Network Engineering Competency.",
        "Earned a Very Competent rating in the Competency Examination (UKK), covering WAN security and network troubleshooting.",
        "Completed a four-month internship involving computer maintenance, Wi-Fi configuration, CCTV installation, and basic web development.",
        "Actively participated in student council (OSIS) activities."
      ],
      id: [
        "Meraih peringkat 1 dalam prestasi akademik dan kompetensi keahlian Teknik Komputer dan Jaringan.",
        "Memperoleh predikat Sangat Kompeten dalam Uji Kompetensi Keahlian (UKK) bidang keamanan WAN dan troubleshooting jaringan.",
        "Menyelesaikan Praktik Kerja Lapangan (PKL) selama empat bulan yang mencakup pemeliharaan komputer, konfigurasi Wi-Fi, instalasi CCTV, dan pengembangan web dasar.",
        "Aktif berpartisipasi dalam kegiatan Organisasi Siswa Intra Sekolah (OSIS)."
      ]
    }
  }
];

