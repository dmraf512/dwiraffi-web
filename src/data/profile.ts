import { Profile } from '../types';

/**
 * ============================================================================
 * PROFILE INFORMATION
 * ============================================================================
 * Edit your basic personal information, headlines, location, and biography here.
 * Profile photo should be placed in `public/images/profile.jpg`.
 * Your CV file should be placed in `public/cv/resume.pdf`.
 */
export const profile: Profile = {
  name: "Dwi Muhammad Raffi",
  nickname: "Dwi Raffi",
  title: {
    en: "Informatics Engineering Student",
    id: "Mahasiswa Teknik Informatika"
  },
  headline: {
    en: "Exploring technology, building solutions, and continuously learning.",
    id: "Mengeksplorasi teknologi, membangun solusi, dan terus belajar berkelanjutan."
  },
  supportingDescription: {
    en: "An Informatics Engineering student interested in networking, cybersecurity, artificial intelligence, and data science.",
    id: "Mahasiswa Teknik Informatika yang tertarik pada bidang jaringan komputer, keamanan siber, kecerdasan buatan, dan sains data."
  },
  location: {
    en: "Surakarta, Indonesia",
    id: "Surakarta, Indonesia"
  },
  email: "dwiraffi0513@gmail.com",
  photo: "/images/profile.jpg",
  cvUrl: "/cv/resume.pdf",
  isOpenToWork: true,
  bio: {
    intro: {
      en: "I'm Dwi Muhammad Raffi, an Informatics Engineering student at Universitas Muhammadiyah Surakarta.",
      id: "Saya Dwi Muhammad Raffi, mahasiswa Teknik Informatika di Universitas Muhammadiyah Surakarta."
    },
    passion: {
      en: "I'm passionate about exploring technology and developing practical solutions through software, networking, and data-driven approaches.",
      id: "Saya memiliki minat mendalam dalam mengeksplorasi teknologi dan mengembangkan solusi aplikatif melalui perangkat lunak, sistem jaringan, serta analisis data."
    },
    learning: {
      en: "I enjoy learning new technologies, experimenting with ideas, and turning concepts into meaningful projects.",
      id: "Saya senang mempelajari teknologi terkini, bereksperimen dengan gagasan baru, dan mentransformasikan konsep menjadi karya yang bermanfaat."
    }
  }
};
