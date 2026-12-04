export type Language = 'en' | 'id';

export interface LocalizedString {
  en: string;
  id: string;
}

export interface LocalizedList {
  en: string[];
  id: string[];
}

export interface Profile {
  name: string;
  nickname: string;
  title: LocalizedString;
  headline: LocalizedString;
  supportingDescription: LocalizedString;
  location: LocalizedString;
  email: string;
  photo: string;
  bio: {
    intro: LocalizedString;
    passion: LocalizedString;
    learning: LocalizedString;
  };
  cvUrl: string;
  isOpenToWork: boolean;
}

export interface Experience {
  id: string;
  position: LocalizedString;
  organization: string;
  employmentType: LocalizedString;
  location: LocalizedString;
  startDate: string;
  endDate: string | null; // null represents "Present" / "Sekarang"
  description: LocalizedString;
  responsibilities: LocalizedList;
  technologies: string[];
  logo?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: LocalizedString;
  major: LocalizedString;
  location: LocalizedString;
  startYear: string;
  endYear: string | null; // null represents "Present" / "Sekarang"
  description?: LocalizedString;
  achievements?: LocalizedList;
  logo?: string;
}

export interface SkillCategory {
  id: string;
  name: LocalizedString;
  skills: string[];
}

export interface ProjectDetails {
  overview: LocalizedString;
  background?: LocalizedString;
  objectives?: LocalizedString;
  features: LocalizedList;
  challenges?: LocalizedString;
  screenshots?: string[];
}

export interface Project {
  id: string;
  title: string;
  category: LocalizedString;
  platform: string;
  shortDescription: LocalizedString;
  technologies: string[];
  status: LocalizedString;
  thumbnail: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  details: ProjectDetails;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expirationDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  certificateImage?: string;
  certificatePdf?: string;
  description: LocalizedString;
}

export interface Achievement {
  id: string;
  title: LocalizedString;
  organizer: string;
  date: string;
  description: LocalizedString;
  proofUrl?: string;
}

export interface SocialLinks {
  email: string;
  linkedin: string;
  github: string;
  instagram?: string;
}

export interface NavItem {
  key: string;
  href: string;
  label: LocalizedString;
}

export interface Translations {
  nav: {
    about: string;
    experience: string;
    education: string;
    skills: string;
    projects: string;
    certifications: string;
    achievements: string;
    contact: string;
  };
  hero: {
    greeting: string;
    viewProjects: string;
    downloadCv: string;
    statusOpen: string;
    connect: string;
  };
  about: {
    title: string;
    subtitle: string;
    summaryHeading: string;
    statusLabel: string;
  };
  experience: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDescription: string;
    present: string;
  };
  education: {
    title: string;
    subtitle: string;
    present: string;
  };
  skills: {
    title: string;
    subtitle: string;
    competenciesLabel: string;
  };
  projects: {
    title: string;
    subtitle: string;
    allFilter: string;
    viewDetails: string;
    viewCode: string;
    liveDemo: string;
    overview: string;
    background: string;
    objectives: string;
    keyFeatures: string;
    challenges: string;
    techStack: string;
    close: string;
    featured: string;
  };
  certifications: {
    title: string;
    subtitle: string;
    verifyCredential: string;
    credentialIdLabel: string;
    issuedOn: string;
    expiresOn: string;
    viewCertificate: string;
    copyCredentialId: string;
  };
  achievements: {
    title: string;
    subtitle: string;
    organizedBy: string;
    emptyTitle: string;
    emptyDescription: string;
    viewVerification: string;
  };
  contact: {
    title: string;
    subtitle: string;
    ctaHeadline: string;
    ctaDescription: string;
    emailMe: string;
    copyEmail: string;
    emailCopied: string;
    connectOnLinkedIn: string;
    browseGitHub: string;
    directEmail: string;
    professionalNetwork: string;
    sourceCodeRepos: string;
    personalUpdates: string;
  };
  footer: {
    tagline: string;
    rights: string;
    backToTop: string;
  };
  common: {
    switchLanguage: string;
    english: string;
    indonesian: string;
  };
}
