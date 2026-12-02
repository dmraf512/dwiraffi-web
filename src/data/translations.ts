import { Translations } from '../types';

/**
 * ============================================================================
 * INTERFACE TRANSLATIONS
 * ============================================================================
 * All UI labels, navigation menus, and section headers in English and Indonesian.
 * Technical terms are kept clear and natural.
 */
export const translations: Record<'en' | 'id', Translations> = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      projects: "Projects",
      certifications: "Certifications",
      achievements: "Achievements",
      contact: "Contact"
    },
    hero: {
      greeting: "Hello, I am",
      viewProjects: "View Projects",
      downloadCv: "Download CV",
      statusOpen: "Open for collaboration & opportunities",
      connect: "Connect:"
    },
    about: {
      title: "About Me",
      subtitle: "Background, mindset, and what drives my work in technology.",
      summaryHeading: "Engineering meaningful solutions with curiosity and discipline.",
      statusLabel: "Status"
    },
    experience: {
      title: "Experience",
      subtitle: "Work history, organizational leadership, and practical engagements.",
      emptyTitle: "Experiences in Progress",
      emptyDescription: "Currently building foundational projects and expanding technical expertise. New formal engagements will be listed here.",
      present: "Present"
    },
    education: {
      title: "Education",
      subtitle: "Academic journey, technical vocational training, and milestones.",
      present: "Present"
    },
    skills: {
      title: "Skills & Interests",
      subtitle: "Technical competencies, toolkits, and areas of engineering focus.",
      competenciesLabel: "competencies"
    },
    projects: {
      title: "Selected Projects",
      subtitle: "Software applications, systems, and network laboratories.",
      allFilter: "All Work",
      viewDetails: "View Details",
      viewCode: "Source Code",
      liveDemo: "Live Demo",
      overview: "Overview",
      background: "Background & Problem",
      objectives: "Project Objectives",
      keyFeatures: "Key Features & Capabilities",
      challenges: "Technical Highlights & Challenges",
      techStack: "Technologies & Architecture",
      close: "Close",
      featured: "Featured"
    },
    certifications: {
      title: "Certifications",
      subtitle: "Industry credentials, standardized competency assessments, and courses.",
      verifyCredential: "Verify Credential",
      credentialIdLabel: "Credential ID",
      issuedOn: "Issued",
      expiresOn: "Expires",
      viewCertificate: "View Certificate",
      copyCredentialId: "Copy Credential ID"
    },
    achievements: {
      title: "Achievements & Honors",
      subtitle: "Academic recognitions, competitions, and milestone accomplishments.",
      organizedBy: "Organized by",
      emptyTitle: "Honors & Achievements",
      emptyDescription: "New achievements, paper presentations, and competition milestones will appear here.",
      viewVerification: "View Verification â†’"
    },
    contact: {
      title: "Get in Touch",
      subtitle: "Let's connect, discuss ideas, or explore collaboration opportunities.",
      ctaHeadline: "Have an idea or want to collaborate?",
      ctaDescription: "I'm always open to meaningful conversations, learning opportunities, technical discussions, and collaborations.",
      emailMe: "Send an Email",
      copyEmail: "Copy Email",
      emailCopied: "Email Copied!",
      connectOnLinkedIn: "Connect on LinkedIn",
      browseGitHub: "Browse GitHub",
      directEmail: "Direct Email",
      professionalNetwork: "Professional Network",
      sourceCodeRepos: "Source Code & Repos",
      personalUpdates: "Personal & Updates"
    },
    footer: {
      tagline: "Built with curiosity, precision, and clean code.",
      rights: "All rights reserved.",
      backToTop: "Back to top"
    },
    common: {
      switchLanguage: "Change Language",
      english: "English",
      indonesian: "Bahasa Indonesia"
    }
  },
  id: {
    nav: {
      about: "Tentang",
      experience: "Pengalaman",
      education: "Pendidikan",
      skills: "Keahlian",
      projects: "Proyek",
      certifications: "Sertifikasi",
      achievements: "Prestasi",
      contact: "Kontak"
    },
    hero: {
      greeting: "Halo, saya",
      viewProjects: "Lihat Proyek",
      downloadCv: "Unduh CV",
      statusOpen: "Terbuka untuk kolaborasi & peluang baru",
      connect: "Terhubung:"
    },
    about: {
      title: "Tentang Saya",
      subtitle: "Latar belakang, motivasi, dan fokus eksplorasi teknologi.",
      summaryHeading: "Membangun solusi bermanfaat dengan rasa ingin tahu dan disiplin.",
      statusLabel: "Status"
    },
    experience: {
      title: "Pengalaman",
      subtitle: "Riwayat kerja, organisasi, dan keterlibatan profesional.",
      emptyTitle: "Pengalaman Sedang Dibangun",
      emptyDescription: "Saat ini sedang aktif membangun proyek nyata dan memperdalam kompetensi teknis. Riwayat pengalaman baru akan dicantumkan di sini.",
      present: "Sekarang"
    },
    education: {
      title: "Pendidikan",
      subtitle: "Perjalanan akademis, pelatihan kejuruan teknik, dan tonggak capaian.",
      present: "Sekarang"
    },
    skills: {
      title: "Keahlian & Minat",
      subtitle: "Kompetensi teknis, perangkat kerja, dan bidang spesialisasi rekayasa.",
      competenciesLabel: "kompetensi"
    },
    projects: {
      title: "Proyek Pilihan",
      subtitle: "Aplikasi perangkat lunak, sistem manajemen, dan laboratorium jaringan.",
      allFilter: "Semua Proyek",
      viewDetails: "Lihat Detail",
      viewCode: "Kode Sumber",
      liveDemo: "Demo Langsung",
      overview: "Ringkasan",
      background: "Latar Belakang & Masalah",
      objectives: "Tujuan Proyek",
      keyFeatures: "Fitur & Kapabilitas Utama",
      challenges: "Tantangan & Solusi Teknis",
      techStack: "Teknologi & Arsitektur",
      close: "Tutup",
      featured: "Unggulan"
    },
    certifications: {
      title: "Sertifikasi",
      subtitle: "Kredensial industri, uji kompetensi terstandar, dan pelatihan formal.",
      verifyCredential: "Verifikasi Kredensial",
      credentialIdLabel: "ID Kredensial",
      issuedOn: "Diterbitkan",
      expiresOn: "Kedaluwarsa",
      viewCertificate: "Lihat Sertifikat",
      copyCredentialId: "Salin ID Kredensial"
    },
    achievements: {
      title: "Prestasi & Penghargaan",
      subtitle: "Apresiasi akademis, kompetisi teknologi, dan pencapaian penting.",
      organizedBy: "Penyelenggara",
      emptyTitle: "Prestasi & Rekognisi",
      emptyDescription: "Prestasi, publikasi karya, dan rekognisi kompetisi terbaru akan diperbarui di sini.",
      viewVerification: "Lihat Verifikasi â†’"
    },
    contact: {
      title: "Hubungi Saya",
      subtitle: "Mari terhubung, bertukar pikiran, atau berdiskusi seputar peluang kerja sama.",
      ctaHeadline: "Punya ide menarik atau ingin berkolaborasi?",
      ctaDescription: "Saya selalu terbuka untuk percakapan bermakna, peluang belajar, diskusi teknis, dan proyek kolaborasi.",
      emailMe: "Kirim Email",
      copyEmail: "Salin Email",
      emailCopied: "Email Tersalin!",
      connectOnLinkedIn: "Terhubung di LinkedIn",
      browseGitHub: "Kunjungi GitHub",
      directEmail: "Email Langsung",
      professionalNetwork: "Jejaring Profesional",
      sourceCodeRepos: "Kode Sumber & Repositori",
      personalUpdates: "Personal & Pembaruan"
    },
    footer: {
      tagline: "Dibangun dengan ketelitian, rasa ingin tahu, dan kode yang bersih.",
      rights: "Hak cipta dilindungi undang-undang.",
      backToTop: "Kembali ke atas"
    },
    common: {
      switchLanguage: "Ganti Bahasa",
      english: "English",
      indonesian: "Bahasa Indonesia"
    }
  }
};

