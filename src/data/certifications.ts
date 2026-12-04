import { Certification } from '../types';

export const certifications: Certification[] = [
  {
    id: "hcia-ai",
    certificatePdf: "/certificates/hcia-ai.pdf",
    name: "Huawei HCIA-AI",
    issuer: "Huawei",
    issueDate: "August 2026",
    expirationDate: "August 2029",
    credentialId: "010102001397810446571409",
    verificationUrl: "https://e.huawei.com/en/talent/#/cert/certificate-verification",
    description: {
      en: "Artificial intelligence principles, machine learning concepts, deep learning architectures, Python programming for AI, and Huawei Ascend AI computing platforms.",
      id: "Prinsip kecerdasan buatan, konsep pembelajaran mesin, arsitektur deep learning, pemrograman Python untuk AI, dan platform komputasi Huawei Ascend AI."
    }
  },
  {
    id: "gemini-certified-student",
    certificatePdf: "/certificates/gemini-certified.pdf",
    name: "Gemini Certified Student - University",
    issuer: "Google for Education",
    issueDate: "September 2026",
    expirationDate: "September 2029",
    credentialId: "194990176",
    verificationUrl: "https://edu.google.accredible.com/85f4a8ca-4193-4c79-8954-7527268e0914",
    description: {
      en: "Demonstrates knowledge of generative AI and Google Gemini, including prompt engineering, responsible AI practices, and AI literacy.",
      id: "Menunjukkan pemahaman tentang generative AI dan Google Gemini, termasuk prompt engineering, penerapan AI yang bertanggung jawab, dan literasi kecerdasan buatan."
    }
  },
  {
    id: "Mastery in Deep Learning - Nasional",
    certificatePdf: "/certificates/mastery-deep-learning.pdf",
    name: "Mastery in Deep Learning - Nasional",
    issuer: "Digital Talent Scholarship",
    issueDate: "September 2026",
    credentialId: "21212077840-393",
    verificationUrl: "https://digitalent.komdigi.go.id/cek-sertifikat",
    description: {
      en: "Data preparation, exploratory data analysis (EDA), predictive model engineering, and communicating data-driven insights.",
      id: "Penyiapan data, analisis data eksploratif (EDA), pemodelan prediktif, dan penyajian wawasan berbasis data."
    }
  },
  {
    id: "fundamental-deep-learning",
    certificatePdf: "/certificates/fundamental-deep-learning.pdf",
    name: "Fundamental Deep Learning",
    issuer: "Dicoding Academy",
    issueDate: "June 2026",
    expirationDate: "June 2029",
    credentialId: "2VX303KEQXYQ",
    verificationUrl: "https://www.dicoding.com/certificates/2VX303KEQXYQ",
    description: {
      en: "Foundational neural network architectures, backpropagation, loss optimization, and image classification implementations.",
      id: "Fondasi arsitektur neural network, backpropagation, optimasi fungsi kerugian, dan implementasi klasifikasi gambar."
    }
  }
];
