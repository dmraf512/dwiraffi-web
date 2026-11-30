import { SkillCategory } from '../types';

/**
 * ============================================================================
 * SKILLS & INTERESTS
 * ============================================================================
 * Categorized technical competencies based on verified academic and project areas.
 * Add, edit, or reorder skills easily within each category array.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "networking",
    name: {
      en: "Networking",
      id: "Jaringan Komputer"
    },
    skills: [
      "MikroTik",
      "Network Configuration",
      "Routing",
      "Network Troubleshooting"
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
      "Security Fundamentals"
    ]
  },
  {
    id: "ai-datascience",
    name: {
      en: "AI & Data Science",
      id: "Kecerdasan Buatan & Sains Data"
    },
    skills: [
      "Python",
      "Machine Learning",
      "Data Analysis",
      "Deep Learning"
    ]
  },
  {
    id: "development",
    name: {
      en: "Development",
      id: "Pengembangan Perangkat Lunak"
    },
    skills: [
      "React",
      "TypeScript",
      "SQL"
    ]
  }
];
