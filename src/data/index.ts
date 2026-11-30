/* Todo o conteúdo resolvido para um idioma. Uso: const c = content(lang). */
import { loc, type Lang } from '../i18n';
import type { Profile, Research, Experience, Education, Course, Project, SkillGroup, Area } from './types';
import { profile } from './profile';
import { research } from './research';
import { experience, education } from './experience';
import { courses, AREAS } from './courses';
import { skillGroups, nextSteps } from './skills';
import { projects } from './projects';

export function content(lang: Lang) {
  return {
    profile: loc<Profile>(profile, lang),
    research: loc<Research>(research, lang),
    experience: loc<Experience[]>(experience, lang),
    education: loc<Education[]>(education, lang),
    courses: loc<Course[]>(courses, lang),
    areas: loc<Record<Area, { label: string }>>(AREAS as never, lang),
    skillGroups: loc<SkillGroup[]>(skillGroups, lang),
    nextSteps: loc<string[]>(nextSteps, lang),
    projects: loc<Project[]>(projects, lang)
  };
}
