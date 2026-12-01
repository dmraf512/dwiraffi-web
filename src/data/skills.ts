import { SkillCategory } from '../types';

/**
 * ============================================================================
 * SKILLS & TECHNICAL COMPETENCIES
 * ============================================================================
 * Organized into 5 distinct categories based on verified curriculum,
 * project implementations, and professional certifications.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "networking-infra",
    name: {
      en: "Networking & Infrastructure",
      id: "Jaringan & Infrastruktur"
    },
    skills: [
      "MikroTik",
      "Network Configuration",
      "Routing & Switching",
      "Network Troubleshooting",
      "VLAN & Subnetting"
    ]
  },
  {
    id: "cybersecurity",
    name: {
      en: "Cybersecurity",
      id: "Keamanan Siber"
    },
    skills: [
      "Network Security",
      "Security Fundamentals",
      "Traffic Analysis",
      "Firewall Filtering"
    ]
  },
  {
    id: "programming-dev",
    name: {
      en: "Programming & Development",
      id: "Pemrograman & Pengembangan"
    },
    skills: [
      "Kotlin",
      "TypeScript",
      "Python",
      "React",
      "Android Development",
      "SQL"
    ]
  },
  {
    id: "ai-datascience",
    name: {
      en: "AI & Data Science",
      id: "Kecerdasan Buatan & Sains Data"
    },
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Data Analysis",
      "Python for AI",
      "Neural Networks"
    ]
  },
  {
    id: "tools-tech",
    name: {
      en: "Tools & Technologies",
      id: "Peralatan & Teknologi"
    },
    skills: [
      "Git & GitHub",
      "Wireshark",
      "PNETLab",
      "VirtualBox",
      "Vite",
      "Tailwind CSS"
    ]
  }
];

