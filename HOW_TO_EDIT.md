# How to Edit Your Portfolio Website

Welcome to your personal portfolio website! This guide explains how to edit, update, and manage your portfolio without touching complex frontend code.

All personal information, experiences, education, projects, certifications, and translations are neatly organized under `src/data/`. Media files and documents are stored in `public/`.

---

## Quick Reference: Which File Controls What?

| Section | Content Controlled | File Path |
| :--- | :--- | :--- |
| **Profile & Bio** | Name, title, headline, bio (EN/ID), location | `src/data/profile.ts` |
| **Profile Photo** | Avatar image displayed in Hero | `public/images/profile.jpg` |
| **Curriculum Vitae** | Downloadable PDF file | `public/cv/resume.pdf` |
| **Experiences** | Jobs, internships, leadership roles | `src/data/experience.ts` |
| **Education** | Universities, schools, degrees, majors | `src/data/education.ts` |
| **Skills** | Technical competencies & categories | `src/data/skills.ts` |
| **Projects** | Software, apps, labs, descriptions, links | `src/data/projects.ts` |
| **Project Images** | Screenshots and thumbnails for projects | `public/images/projects/` |
| **Certifications** | Industry certificates, licenses, credentials | `src/data/certifications.ts` |
| **Achievements** | Honors, awards, and competitions | `src/data/achievements.ts` |
| **Social Links** | LinkedIn, GitHub, email, Instagram | `src/data/social.ts` |
| **Translations** | UI labels, buttons, navigation text | `src/data/translations.ts` |
| **Theme & Colors** | Modern Tech palette tokens (Navy, Midnight, Royal, Electric Blue, Cyan) | `src/constants/theme.ts` |

---

## 1. How to Change Name, Title, and Headline

Open `src/data/profile.ts`:

```typescript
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
  location: {
    en: "Surakarta, Indonesia",
    id: "Surakarta, Indonesia"
  },
  email: "dwiraffi0513@gmail.com",
  ...
};
```

Simply update any string and save the file. Both English (`en`) and Indonesian (`id`) values are supported.

---

## 2. How to Edit the Biography in Both Languages

Open `src/data/profile.ts` and locate the `bio` object:

```typescript
bio: {
  intro: {
    en: "I'm Dwi Muhammad Raffi, an Informatics Engineering student at Universitas Muhammadiyah Surakarta.",
    id: "Saya Dwi Muhammad Raffi, mahasiswa Teknik Informatika di Universitas Muhammadiyah Surakarta."
  },
  passion: {
    en: "I'm passionate about exploring technology and developing practical solutions...",
    id: "Saya bersemangat dalam mengeksplorasi teknologi dan mengembangkan solusi praktis..."
  },
  learning: {
    en: "I enjoy learning new technologies, experimenting with ideas...",
    id: "Saya senang mempelajari teknologi baru, bereksperimen dengan berbagai ide..."
  }
}
```

The About Me section renders these into two clean editorial paragraphs:
- **Paragraph 1**: Combines `intro` and `passion`.
- **Paragraph 2**: Displays `learning`.

No separate cards or complex subcomponents are used, keeping readability clean and typography focused.

---

## 3. How to Replace Your Profile Photo

1. Prepare your photo in JPG or PNG format.
2. Rename your photo to `profile.jpg`.
3. Put it in `public/images/profile.jpg` (replacing the existing file).
4. If your photo uses a different filename or format (e.g., `avatar.png`), update `photo: "/images/avatar.png"` in `src/data/profile.ts`.

---

## 4. How to Add or Remove Work / Organization Experiences

Open `src/data/experience.ts`. To add a new experience, add an object to the `experiences` array:

```typescript
export const experiences: Experience[] = [
  {
    id: "network-engineer-intern",
    position: {
      en: "Network Engineering Intern",
      id: "Magang Network Engineer"
    },
    organization: "PT Telekomunikasi Indonesia",
    employmentType: {
      en: "Internship",
      id: "Magang"
    },
    location: {
      en: "Surakarta, Indonesia",
      id: "Surakarta, Indonesia"
    },
    startDate: "2024",
    endDate: null, // Use null for "Present" / "Sekarang"
    description: {
      en: "Maintained routing configurations and monitored campus network infrastructure.",
      id: "Memelihara konfigurasi routing dan memantau infrastruktur jaringan kampus."
    },
    responsibilities: {
      en: [
        "Configured MikroTik routing protocols and managed VLAN segmentation.",
        "Conducted packet analysis and latency optimization with Wireshark."
      ],
      id: [
        "Mengonfigurasi protokol routing MikroTik dan segmentasi VLAN.",
        "Menganalisis lalu lintas paket dan optimasi latensi dengan Wireshark."
      ]
    },
    technologies: ["MikroTik", "VLAN", "Wireshark", "Routing"]
  }
];
```

To remove an experience, delete its block from the array. If the array is empty (`experiences = []`), the website displays a clean "Experiences in Progress" note automatically.

---

## 5. How to Edit Education History

Open `src/data/education.ts`. Each entry represents an academic institution:

```typescript
export const educationList: Education[] = [
  {
    id: "edu-ums",
    institution: "Universitas Muhammadiyah Surakarta",
    degree: {
      en: "Bachelor of Computer Science (S.Kom.) Candidate",
      id: "Sarjana Komputer (S.Kom.) - Sedang Berjalan"
    },
    major: {
      en: "Informatics Engineering",
      id: "Teknik Informatika"
    },
    location: {
      en: "Surakarta, Indonesia",
      id: "Surakarta, Indonesia"
    },
    startYear: "Present",
    endYear: null, // null represents "Present" / "Sekarang"
    description: {
      en: "Focusing on computer networks, cybersecurity, and machine learning.",
      id: "Fokus mendalami jaringan komputer, keamanan siber, dan pembelajaran mesin."
    },
    achievements: {
      en: ["Member of informatics study groups."],
      id: ["Aktif dalam kelompok belajar informatika."]
    }
  }
];
```

---

## 6. How to Add, Edit, and Remove Projects

Open `src/data/projects.ts`.

### To Add a New Project:
Add an object to the `projects` array:

```typescript
{
  id: "my-new-project",
  title: "Project Title",
  category: {
    en: "Web Development",
    id: "Pengembangan Web"
  },
  platform: "Web Application",
  shortDescription: {
    en: "A concise overview of what the application does.",
    id: "Ringkasan singkat mengenai fungsi aplikasi."
  },
  technologies: ["React", "TypeScript", "Tailwind CSS"],
  status: {
    en: "Completed",
    id: "Selesai"
  },
  thumbnail: "/images/projects/my-new-project.jpg",
  githubUrl: "https://github.com/dwiraffi/my-new-project",
  demoUrl: "https://my-demo-link.com", // Or omit/set to undefined
  featured: true, // Highlights with 'Featured' badge
  details: {
    overview: {
      en: "Detailed description of the application...",
      id: "Deskripsi rinci mengenai aplikasi..."
    },
    background: {
      en: "Why this project was built...",
      id: "Latar belakang pembuatan proyek..."
    },
    objectives: {
      en: "The primary goals achieved...",
      id: "Tujuan utama proyek..."
    },
    features: {
      en: [
        "Feature 1 description.",
        "Feature 2 description."
      ],
      id: [
        "Deskripsi fitur 1.",
        "Deskripsi fitur 2."
      ]
    },
    challenges: {
      en: "Key technical challenge overcome...",
      id: "Tantangan teknis utama yang diselesaikan..."
    }
  }
}
```

### To Remove a Project:
Simply remove its object from the array.

---

## 7. How to Change Project Thumbnails

1. Place your screenshot/thumbnail inside `public/images/projects/` (e.g. `public/images/projects/my-app.jpg`).
2. In `src/data/projects.ts`, point `thumbnail` to `"/images/projects/my-app.jpg"`.

---

## 8. How to Add Certifications

Open `src/data/certifications.ts`:

```typescript
{
  id: "cert-slug",
  name: "Certification Name",
  issuer: "Issuing Organization",
  issueDate: "2024",
  credentialId: "CERT-ID-12345",
  verificationUrl: "https://issuer.com/verify/12345",
  description: {
    en: "What was mastered in this certification...",
    id: "Materi dan kompetensi yang diuji dalam sertifikasi..."
  }
}
```

---

## 9. How to Add Achievements

Open `src/data/achievements.ts`:

```typescript
{
  id: "ach-1",
  title: {
    en: "Finalist in Technology Innovation Showcase",
    id: "Finalis Ajang Inovasi Teknologi Mahasiswa"
  },
  organizer: "Faculty of Communication and Informatics, UMS",
  date: "2024",
  description: {
    en: "Presented software prototype addressing local SME digital workflow.",
    id: "Mempresentasikan purwarupa perangkat lunak alur kerja UMKM lokal."
  },
  proofUrl: "https://ums.ac.id" // Optional verification link
}
```

---

## 10. How to Edit Technical Skills

Open `src/data/skills.ts`. Each category contains an array of skill strings:

```typescript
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
}
```

Add or remove skill names directly in the `skills` array.

---

## 11. How to Update LinkedIn, GitHub, and Social Links

Open `src/data/social.ts`:

```typescript
export const socialLinks: SocialLinks = {
  email: "dwiraffi0513@gmail.com",
  linkedin: "https://www.linkedin.com/in/dwiraffi",
  github: "https://github.com/dwiraffi",
  instagram: "https://instagram.com/dwiraffi"
};
```

---

## 12. How to Replace Your CV / Resume

1. Export your latest CV from Canva, Word, or LaTeX as a PDF.
2. Rename the PDF file to `resume.pdf`.
3. Copy it into `public/cv/resume.pdf` (replacing the existing file).
4. When visitors click the **Download CV** button, this file will be automatically downloaded.

---

## 13. How to Change Website Translations

Open `src/data/translations.ts`. It contains two dictionaries:
- `en`: English navigation text, buttons, titles, and placeholders.
- `id`: Indonesian equivalents.

---

## 14. How to Run Locally

1. Clone or download the repository to your machine.
2. In the project folder, install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) (or the port indicated in terminal) in your browser.

---

## 15. How to Deploy Updates to Vercel

### Option A: Connecting via GitHub (Recommended)
1. Push your code to a repository on GitHub (e.g., `github.com/dwiraffi/portfolio`).
2. Log in to [vercel.com](https://vercel.com).
3. Click **Add New...** -> **Project**.
4. Select your GitHub repository.
5. Vercel automatically detects **Vite**.
6. Click **Deploy**.
7. Every time you push changes to GitHub, Vercel will rebuild and deploy your site automatically!

### Option B: Deploying via Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the simple terminal prompts to deploy.
