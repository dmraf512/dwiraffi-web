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
    startYear: "",
    endYear: null, // Current ongoing study
    description: {
      en: "Focusing on computer networks, cybersecurity, machine learning, and modern software development.",
      id: "Fokus mendalami jaringan komputer, keamanan siber, pembelajaran mesin, dan rekayasa perangkat lunak modern."
    },
    achievements: {
      en: [
        "Active member in computer science student study groups.",
        "Developing hands-on projects in networking, artificial intelligence, and web technologies."
      ],
      id: [
        "Aktif dalam kelompok belajar mahasiswa teknik informatika.",
        "Mengembangkan proyek praktis dalam jaringan, kecerdasan buatan, dan teknologi web."
      ]
    }
  },
  {
    id: "edu-smk-bhakti-persada",
    institution: "SMK Bhakti Persada",
    degree: {
      en: "Vocational High School Diploma",
      id: "Sekolah Menengah Kejuruan (SMK)"
    },
    major: {
      en: "Computer and Network Engineering (TKJ)",
      id: "Teknik Komputer dan Jaringan (TKJ)"
    },
    location: {
      en: "Indonesia",
      id: "Indonesia"
    },
    startYear: "",
    endYear: "",
    description: {
      en: "Acquired fundamental expertise in networking protocols, hardware maintenance, subnetting, and server administration.",
      id: "Mempelajari dasar protokol jaringan, pemeliharaan perangkat keras, subnetting, dan administrasi server jaringan."
    },
    achievements: {
      en: [
        "Practical experience configuring local area networks (LAN), routing, and switching.",
        "Hands-on practice in network troubleshooting and cabling infrastructure."
      ],
      id: [
        "Praktik konfigurasi jaringan lokal (LAN), routing, dan switching.",
        "Penyelesaian masalah jaringan dan instalasi infrastruktur kabel data."
      ]
    }
  }
];
