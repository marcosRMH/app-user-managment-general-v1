import {
  CarouselItem,
  ExperienceItem,
  PortfolioData,
  PortfolioLang,
  PortfolioView,
  ProjectItem,
  SkillGroup,
} from '../../models/portfolioDto';

/** Find, within an array of multilingual items, the node for the given language. */
const pickLangNode = <T,>(
  section: Array<Record<string, T>> | undefined,
  lang: PortfolioLang,
): T | undefined => {
  if (!Array.isArray(section)) {
    return undefined;
  }
  for (const item of section) {
    if (item && typeof item === 'object' && lang in item) {
      return item[lang];
    }
  }
  return undefined;
};

const buildSkills = (node: Record<string, string[]> | undefined): SkillGroup[] => {
  if (!node) {
    return [];
  }
  return Object.entries(node).map(([group, items]) => ({
    group: group.replace(/-/g, ' '),
    items: Array.isArray(items) ? items : [],
  }));
};

const buildExperience = (
  node: Array<Record<string, { text: string; time: string }>> | undefined,
): ExperienceItem[] => {
  if (!Array.isArray(node)) {
    return [];
  }
  return node.flatMap((entry) =>
    Object.entries(entry).map(([role, value]) => ({
      role,
      text: value?.text ?? '',
      time: value?.time ?? '',
    })),
  );
};

const buildProjects = (
  node: Array<{ tecnologies: string[]; nameProject: string; text: string }> | undefined,
): ProjectItem[] => {
  if (!Array.isArray(node)) {
    return [];
  }
  return node.map((p) => ({
    name: p.nameProject ?? '',
    text: p.text ?? '',
    tech: Array.isArray(p.tecnologies) ? p.tecnologies : [],
  }));
};

const buildCarousel = (
  section: PortfolioData['carrousel'],
  lang: PortfolioLang,
): CarouselItem[] => {
  if (!Array.isArray(section)) {
    return [];
  }
  for (const item of section) {
    if (!item || typeof item !== 'object' || !(lang in item)) {
      continue;
    }
    // The language node may hold {descImg,img}; es keeps descImg at the top level.
    const node = (item[lang] ?? {}) as { descImg?: string[]; img?: string[] };
    const top = item as unknown as { descImg?: string[]; img?: string[] };
    const descImg = node.descImg ?? top.descImg ?? [];
    const img = node.img ?? top.img ?? [];
    const count = Math.max(descImg.length, img.length);
    const out: CarouselItem[] = [];
    for (let i = 0; i < count; i += 1) {
      out.push({ desc: descImg[i] ?? '', img: img[i] ?? '' });
    }
    return out;
  }
  return [];
};

export const buildPortfolioView = (
  data: PortfolioData | undefined,
  lang: PortfolioLang,
): PortfolioView => {
  const safe = data ?? {};
  return {
    aboutMe: pickLangNode(safe.aboutMe, lang) ?? '',
    skills: buildSkills(pickLangNode(safe.habilities, lang)),
    titles: pickLangNode(safe.titles, lang) ?? [],
    experience: buildExperience(pickLangNode(safe.experience, lang)),
    projects: buildProjects(pickLangNode(safe.projects, lang)),
    carousel: buildCarousel(safe.carrousel, lang),
  };
};
