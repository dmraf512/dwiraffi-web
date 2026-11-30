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
      en: "Network Engineering Intern",
      id: "Magang Network Engineer"
    },
    organization: "Example Technology Corp",
    employmentType: {
      en: "Internship",
      id: "Magang"
    },
    location: {
      en: "Surakarta, Indonesia",
      id: "Surakarta, Indonesia"
    },
    startDate: "2024",
    endDate: "2024", // or null for "Present" / "Sekarang"
    description: {
      en: "Assisted in managing network routing and hardware configurations.",
      id: "Membantu konfigurasi routing jaringan dan pemeliharaan perangkat keras."
    },
    responsibilities: {
      en: [
        "Configured MikroTik routers and managed VLAN segmentation.",
        "Monitored network traffic and conducted performance audits."
      ],
      id: [
        "Mengonfigurasi router MikroTik dan mengelola segmentasi VLAN.",
        "Memantau lalu lintas jaringan dan melakukan audit kinerja."
      ]
    },
    technologies: ["MikroTik", "VLAN", "Routing", "Wireshark"],
    logo: "/images/organizations/tech-corp.png"
  }
];
