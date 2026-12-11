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

/** A headline number on the impact page. */
export interface ImpactStat {
  id: string;
  /** Exact count from the source. */
  value: number;
  /**
   * Round down to a multiple of this and show it with a "+" (577 with 10 shows "570+").
   * Omit to show the exact value.
   */
  roundDownTo?: number;
  label: { en: string; es: string };
}

/** One count per calendar year, for the per-year charts. */
export interface ImpactSeries {
  id: string;
  title: { en: string; es: string };
  /** Must add up to the `value` of the stat with the same id. */
  perYear: { year: number; value: number }[];
}

export interface ImpactData {
  /** ISO date the numbers were collected, e.g. `2026-12-11`. */
  asOf: string;
  stats: ImpactStat[];
  series: ImpactSeries[];
  highlights: { en: string; es: string }[];
}
