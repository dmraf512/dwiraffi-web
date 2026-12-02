import { Experience } from '../types';

export const experiences: Experience[] = [
  {
    id: "exp-1",
    position: {
      en: "IT Support Intern",
      id: "Magang IT Support"
    },
    organization: "CV Richan Cybershield Solution",
    employmentType: {
      en: "Internship",
      id: "Praktik Kerja Lapangan (PKL)"
    },
    location: {
      en: "Bekasi, Indonesia",
      id: "Bekasi, Indonesia"
    },
    startDate: "July 2024",
    endDate: "October 2024",
    description: {
      en: "Supported the school's IT operations during a four-month vocational internship, covering computer maintenance, network infrastructure, CCTV systems, and basic website management.",
      id: "Mendukung operasional teknologi informasi sekolah selama empat bulan Praktik Kerja Lapangan, mencakup pemeliharaan komputer, infrastruktur jaringan, sistem CCTV, dan pengelolaan dasar website."
    },
    responsibilities: {
      en: [
        "Maintained computers and laptops, including RAM and SSD upgrades and basic hardware troubleshooting.",
        "Assisted with LAN cable installation, RJ45 crimping, and Wi-Fi network configuration.",
        "Supported CCTV installation, inspection, and maintenance.",
        "Assisted with school website maintenance and basic content updates.",
        "Provided technical support for day-to-day IT operational needs."
      ],
      id: [
        "Melakukan pemeliharaan komputer dan laptop, termasuk upgrade RAM dan SSD serta troubleshooting perangkat keras dasar.",
        "Membantu instalasi jaringan LAN, crimping kabel RJ45, dan konfigurasi jaringan Wi-Fi.",
        "Mendukung instalasi, pemeriksaan, dan pemeliharaan sistem CCTV.",
        "Membantu pemeliharaan website sekolah dan pembaruan konten dasar.",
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


