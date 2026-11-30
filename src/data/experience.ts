import { Experience } from '../types';

/**
 * ============================================================================
 * WORK & ORGANIZATIONAL EXPERIENCES
 * ============================================================================
 * Currently initialized as an empty array as specified in project requirements
 * to avoid inventing unverified employment history.
 *
 * To add an experience entry, simply uncomment and edit the sample object below.
 */

export const experiences: Experience[] = [
  {
    id: "exp-1",
    position: {
      en: "IT Support Intern",
      id: "Magang IT Support"
    },
    organization: "SMK Bhakti Persada",
    employmentType: {
      en: "Internship",
      id: "Praktik Kerja Lapangan (PKL)"
    },
    location: {
      en: "Bekasi, Indonesia",
      id: "Bekasi, Indonesia"
    },
    startDate: "202X",
    endDate: "202X",
    description: {
      en: "Completed a four-month vocational internship supporting daily IT operations, including computer maintenance, network infrastructure, CCTV systems, and basic website management.",
      id: "Menyelesaikan Praktik Kerja Lapangan selama empat bulan dengan mendukung operasional IT, meliputi pemeliharaan komputer, infrastruktur jaringan, sistem CCTV, dan pengelolaan dasar website."
    },
    responsibilities: {
      en: [
        "Performed computer and laptop maintenance, hardware upgrades (RAM and SSD), and basic troubleshooting.",
        "Assisted in LAN cable installation, RJ45 crimping, and Wi-Fi network configuration.",
        "Supported CCTV installation and maintenance.",
        "Assisted with basic school website maintenance and updates.",
        "Provided technical support for daily IT operations."
      ],
      id: [
        "Melakukan pemeliharaan komputer dan laptop, peningkatan perangkat keras (RAM dan SSD), serta troubleshooting dasar.",
        "Membantu instalasi kabel LAN, crimping RJ45, dan konfigurasi jaringan Wi-Fi.",
        "Mendukung instalasi dan pemeliharaan CCTV.",
        "Membantu pemeliharaan dan pembaruan dasar website sekolah.",
        "Memberikan dukungan teknis untuk kebutuhan operasional IT sehari-hari."
      ]
    },
    technologies: [
      "Computer Hardware",
      "LAN",
      "Wi-Fi",
      "RJ45",
      "CCTV",
      "IT Support"
    ],
    logo: "/images/organizations/bhakti-persada.png"
  }
];
