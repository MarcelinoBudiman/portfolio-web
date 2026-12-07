export type ChapterId = 'sanctum' | 'grimoire' | 'chronicle' | 'arcana' | 'owlery';

export type ThemeMode = 'midnight' | 'parchment';

export type ProjectStatus = 'live' | 'case-study' | 'internal';

export interface ChapterMeta {
  id: ChapterId;
  roman: string;
  label: string;
  spellName: string;
  tourNote: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  subtitle: string;
  role: string;
  period: string;
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  metrics?: ProjectMetric[];
  highlights: string[];
  deepDive?: string[];
  stack: string[];
  storeUrl?: string;
  storeLabel?: string;
  availabilityNote?: string;
  featured?: boolean;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  highlight: string;
  focus: string;
  activities: string[];
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  period: string;
  url?: string;
}

export interface CraftPillar {
  id: string;
  title: string;
  oneLiner: string;
  tools: string[];
}
