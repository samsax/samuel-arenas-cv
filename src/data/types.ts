export interface CVData {
  personal: PersonalInfo;
  summary: {
    en: string;
    es: string;
  };
  experience: ExperienceItem[];
  skills: {
    now: string[];
    earlier: string[];
  };
  certifications: Certification[];
  education: Education;
  languages: Language[];
  hobbies: {
    en: string[];
    es: string[];
  };
}

export interface PersonalInfo {
  fullName: string;
  title: {
    en: string;
    es: string;
  };
  email: string;
  linkedin: string;
  githubPersonal: string;
}

export interface ExperienceItem {
  /** Stable id, so other pages can look up an entry without relying on its position. */
  id: string;
  company: { en: string; es: string };
  location: { en: string; es: string };
  roles: Role[];
  overview?: {
    en: string;
    es: string;
  };
  achievements: {
    en: string[];
    es: string[];
  };
}

export interface Role {
  title: {
    en: string;
    es: string;
  };
  /** ISO year-month, e.g. `2024-04`. */
  startDate: string;
  /** ISO year-month, or `null` for the current role. */
  endDate: string | null;
}

export interface Certification {
  name: string;
  issuer?: string;
  /** ISO year-month. */
  issuedAt?: string;
}

export interface Education {
  degree: {
    en: string;
    es: string;
  };
  institution: string;
  /** ISO year-month. */
  startDate: string;
  /** ISO year-month. */
  endDate: string;
  note: {
    en: string;
    es: string;
  };
}

export interface Language {
  name: {
    en: string;
    es: string;
  };
  level: {
    en: string;
    es: string;
  };
}

export type ProjectGroupId = 'procore' | 'datahome' | 'university' | 'personal';

export interface ProjectGroup {
  id: ProjectGroupId;
  title: { en: string; es: string };
  /** ISO year-month. Omitted for personal projects. */
  startDate?: string;
  /** ISO year-month, or `null` while ongoing. */
  endDate?: string | null;
}

export interface ProjectLink {
  label: { en: string; es: string };
  url: string;
}

export interface Project {
  /** Unique, URL-safe id. */
  slug: string;
  group: ProjectGroupId;
  name: { en: string; es: string };
  summary: { en: string; es: string };
  stack: string[];
  links?: ProjectLink[];
}
