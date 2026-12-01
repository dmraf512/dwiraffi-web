import { Certification } from '../types';

/**
 * ============================================================================
 * CERTIFICATIONS
 * ============================================================================
 * Professional certifications and competency credentials.
 * Credential IDs and specific issue dates can be entered once available.
 * Official verification portals are linked for credential validation.
 */
export const certifications: Certification[] = [
  {
    id: "hcia-ai",
    name: "Huawei HCIA-AI",
    issuer: "Huawei",
    issueDate: "", // Insert certification year/date when available
    credentialId: "", // Insert your official Credential ID here
    verificationUrl: "https://e.huawei.com/en/talent/#/cert",
    description: {
      en: "Artificial intelligence principles, machine learning concepts, deep learning architectures, Python programming for AI, and Huawei Ascend AI computing platforms.",
      id: "Prinsip kecerdasan buatan, konsep pembelajaran mesin, arsitektur deep learning, pemrograman Python untuk AI, dan platform komputasi Huawei Ascend AI."
    }
  },
  {
    id: "associate-data-scientist",
    name: "Associate Data Scientist",
    issuer: "Digital Talent Academy",
    issueDate: "",
    credentialId: "",
    verificationUrl: "https://digitalent.kominfo.go.id/",
    description: {
      en: "Data preparation, exploratory data analysis (EDA), predictive model engineering, and communicating data-driven insights.",
      id: "Penyiapan data, analisis data eksploratif (EDA), pemodelan prediktif, dan penyajian wawasan berbasis data."
    }
  },
  {
    id: "fundamental-deep-learning",
    name: "Fundamental Deep Learning",
    issuer: "Dicoding Academy",
    issueDate: "",
    credentialId: "",
    verificationUrl: "https://www.dicoding.com/certificates",
    description: {
      en: "Foundational neural network architectures, backpropagation, loss optimization, and image classification implementations.",
      id: "Fondasi arsitektur neural network, backpropagation, optimasi fungsi kerugian, dan implementasi klasifikasi gambar."
    }
  }
];

