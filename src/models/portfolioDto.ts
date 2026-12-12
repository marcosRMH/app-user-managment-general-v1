export type PortfolioLang = 'es' | 'en';

/** Raw API payload (data node). Shapes are irregular/multilingual per section. */
export interface PortfolioData {
  configRecapcha?: { tokenRECAPCHAclient?: string };
  aboutMe?: Array<Record<string, string>>;
  habilities?: Array<Record<string, Record<string, string[]>>>;
  titles?: Array<Record<string, string[]>>;
  carrousel?: Array<Record<string, { descImg?: string[]; img?: string[] } | string[] | undefined>>;
  experience?: Array<Record<string, Array<Record<string, { text: string; time: string }>>>>;
  projects?: Array<Record<string, Array<{ tecnologies: string[]; nameProject: string; text: string }>>>;
}

/* View models used by the UI after picking a language */
export interface SkillGroup {
  group: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  text: string;
  time: string;
}

export interface ProjectItem {
  name: string;
  text: string;
  tech: string[];
}

export interface CarouselItem {
  desc: string;
  img: string;
}

export interface PortfolioView {
  aboutMe: string;
  skills: SkillGroup[];
  titles: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  carousel: CarouselItem[];
}

/* --- Local preview drafts (bilingual) --- */

export type PortfolioSection = 'about' | 'experience' | 'projects' | 'skills' | 'gallery';

export interface LangText {
  es: string;
  en: string;
}

export interface ExperienceDraft {
  role: LangText;
  time: string;
  text: LangText;
}

export interface ProjectDraft {
  name: LangText;
  tech: string[];
  text: LangText;
}

export interface SkillDraft {
  category: LangText;
  skill: string;
}

export interface GalleryDraft {
  img: string;
  desc: LangText;
}

export interface PortfolioDrafts {
  about: LangText | null;
  experience: ExperienceDraft[];
  projects: ProjectDraft[];
  skills: SkillDraft[];
  gallery: GalleryDraft[];
}
