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
      en: "I am Dwi Muhammad Raffi, an Informatics Engineering student at Universitas Muhammadiyah Surakarta,",
      id: "Saya Dwi Muhammad Raffi, mahasiswa Teknik Informatika di Universitas Muhammadiyah Surakarta "
    },
    passion: {
      en: "with an educational background in Computer and Network Engineering. I have a strong interest in information technology, particularly computer networking, cybersecurity, artificial intelligence, and software development.",
      id: "dengan latar belakang pendidikan Teknik Komputer dan Jaringan. Saya memiliki ketertarikan pada bidang teknologi informasi, khususnya jaringan komputer, keamanan siber, kecerdasan buatan, dan pengembangan perangkat lunak."
    },
    learning: {
      en: "I enjoy exploring technology through self-directed learning, experimentation, and hands-on project development. By combining my foundational knowledge of networking and computing with advancements in modern technology, I continuously strive to expand my technical competencies and build practical, efficient, and impactful technological solutions.",
      id: "Saya senang mengeksplorasi teknologi melalui pembelajaran mandiri, eksperimen, dan pengembangan proyek praktis. Dengan menggabungkan pemahaman fundamental jaringan dan komputasi dengan perkembangan teknologi modern, saya terus berupaya memperluas kompetensi serta membangun solusi teknologi yang aplikatif, efisien, dan bermanfaat."
    }
  }
};
