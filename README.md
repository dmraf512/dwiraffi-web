# Dwi Muhammad Raffi — Personal Portfolio Website

A clean, minimalist, modern, and professional personal portfolio website for **Dwi Muhammad Raffi**, an Informatics Engineering student at Universitas Muhammadiyah Surakarta, Indonesia.

Built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

---

## 🌟 Features

- **Editorial Minimalist Aesthetic**: Off-white canvas (`#FAFAF8`), crisp white cards, charcoal typography (`#171717`), and subtle borders (`#EAEAE7`).
- **Bilingual Support (EN / ID)**: Instant toggle between English and Bahasa Indonesia with state persistence via `localStorage`.
- **Zero-Hardcoding Architecture**: 100% of personal content (profile, bio, experience, education, skills, projects, certifications, social links) is stored in clean TypeScript data modules under `src/data/`.
- **Selected Project Showcase**: Interactive project cards with category filtering and comprehensive Project Details Modal (overview, objectives, features, technical highlights, and links).
- **Verified Credentials Gallery**: Clean certification cards with verified issuer links, credential IDs, and one-click copy.
- **Graceful Empty States**: Clean, thoughtful fallbacks for experiences and achievements.
- **Mobile Responsive & Accessible**: Semantic HTML5, WCAG AA contrast, touch targets, and keyboard navigation.
- **Deployment Ready**: Fully optimized for deployment on Vercel and GitHub Pages.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Typography**: Plus Jakarta Sans & JetBrains Mono

---

## 📂 Project Structure

```text
├── public/
│   ├── cv/
│   │   └── resume.pdf           # Downloadable Curriculum Vitae
│   └── images/
│       ├── profile.jpg          # Profile photo
│       └── projects/            # Project thumbnails
│           ├── velora.jpg
│           ├── keripik-bawang.jpg
│           └── network-lab.jpg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx       # 3-Zone Top Bar with EN/ID switcher
│   │   │   └── Footer.tsx       # Footer with back-to-top and copyright
│   │   ├── sections/
│   │   │   ├── Hero.tsx         # Introduction & primary CTAs
│   │   │   ├── About.tsx        # Bilingual biography & mindset
│   │   │   ├── Experience.tsx   # Chronological work history
│   │   │   ├── Education.tsx    # Academic journey (UMS & SMK)
│   │   │   ├── Skills.tsx       # Competencies & toolkits
│   │   │   ├── Projects.tsx     # Filterable project showcase
│   │   │   ├── Certifications.tsx # Verified credentials
│   │   │   ├── Achievements.tsx # Honors & awards
│   │   │   └── Contact.tsx      # Email copy & social links
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── ProjectCard.tsx
│   │       ├── ProjectModal.tsx
│   │       ├── CertificateCard.tsx
│   │       └── LanguageSwitcher.tsx
│   ├── data/
│   │   ├── profile.ts           # Basic profile, headlines & bio
│   │   ├── experience.ts        # Work & organizational history
│   │   ├── education.ts         # Academic history
│   │   ├── skills.ts            # Categorized skills
│   │   ├── projects.ts          # Project showcase & modal data
│   │   ├── certifications.ts    # Certificates & credentials
│   │   ├── achievements.ts      # Honors & competition awards
│   │   ├── social.ts            # Contact & social links
│   │   └── translations.ts      # English & Indonesian strings
│   ├── hooks/
│   │   └── useLanguage.tsx      # Language switcher context & state
│   ├── lib/
│   │   ├── utils.ts             # Localization helpers & filters
│   │   └── utils.test.ts        # Pure logic unit tests (node:test)
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── HOW_TO_EDIT.md               # Step-by-step editing manual
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18+ recommended)
- npm or yarn or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/dwiraffi/portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Run the development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
```

The compiled output will be generated inside the `dist/` directory, ready for deployment.

### Running Unit Tests

```bash
npx --yes tsx --test src/lib/utils.test.ts
```

---

## 📖 How to Update Content

Please see **[HOW_TO_EDIT.md](./HOW_TO_EDIT.md)** for detailed instructions on modifying your profile, bio, experiences, projects, photos, and CV.

---

## 📄 License

MIT License. Designed and developed for Dwi Muhammad Raffi.
