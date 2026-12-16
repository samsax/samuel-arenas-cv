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
  /** ISO year-month the CV content was last updated, e.g. `2026-12`. */
  lastUpdated: string;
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
  /** Public page for the issuer. The logo links here. */
  issuerUrl?: string;
  /** Path under /public, shown in place of the default mark. */
  logo?: string;
  /** ISO year-month. */
  issuedAt?: string;
  /** ISO year-month. */
  expiresAt?: string;
  credentialId?: string;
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

/** The one outcome the impact page leads with, shown as a large figure. */
export interface ImpactHero {
  /** The figure as shown, e.g. `80%+`. */
  value: { en: string; es: string };
  /** Completes the figure, e.g. "of paying customers ...". */
  label: { en: string; es: string };
}

/** A number in the impact page's tile row. */
export interface ImpactStat {
  id: string;
  value: number;
  /**
   * Round down to a multiple of this and show it with a "+" (577 with 10 shows "570+").
   * Omit to show the exact value.
   */
  roundDownTo?: number;
  /** Show this many decimals, rounded down (1.82 with 1 shows "1.8"). */
  decimals?: number;
  label: { en: string; es: string };
}

/** Something that happened in a given year, shown under that year's column. */
export interface ImpactMilestone {
  year: number;
  label: { en: string; es: string };
}

/** One count per calendar year. Every series is in the table; `charted` ones also get a chart. */
export interface ImpactSeries {
  id: string;
  title: { en: string; es: string };
  perYear: { year: number; value: number }[];
  charted: boolean;
  milestones?: ImpactMilestone[];
  /** Context shown under the chart, e.g. why a year stands out. */
  note?: { en: string; es: string };
}

export interface ImpactData {
  /** ISO date the numbers were collected, e.g. `2026-12-11`. */
  asOf: string;
  hero: ImpactHero;
  stats: ImpactStat[];
  series: ImpactSeries[];
  highlights: { en: string; es: string }[];
}
