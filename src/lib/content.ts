import type { Certification, Profile, Project, ProjectCategory, Skill, UIStrings } from '../types'

export const FEATURED_PROJECT_IDS = ['bible-pwa', 'scaffolder-cli', 'todos-api', 'taskly'] as const

export function getFeaturedProjects(projects: Project[]): Project[] {
  return FEATURED_PROJECT_IDS.map((id) => projects.find((project) => project.id === id)).filter(
    (project): project is Project => Boolean(project),
  )
}

export function whatsappHref(phone: string | undefined, message?: string): string {
  const digits = (phone ?? '').replace(/\D/g, '')
  const base = `https://wa.me/${digits}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/\s+/g, '')}`
}

export function socialLabels(ui: UIStrings, profile: Profile) {
  return {
    github: ui.footer.githubAria.replace('{name}', profile.name),
    linkedin: ui.footer.linkedinAria.replace('{name}', profile.name),
    email: ui.footer.emailAria.replace('{name}', profile.name),
    whatsapp: ui.footer.whatsappAria.replace('{name}', profile.name),
  }
}

export function portraitAlt(ui: UIStrings, profile: Profile): string {
  return ui.bio.portraitAlt.replace('{name}', profile.name)
}

export function certAlt(ui: UIStrings, cert: Certification): string {
  return ui.certs.alt.replace('{title}', cert.title).replace('{issuer}', cert.issuer)
}

export function skillProgressLabel(ui: UIStrings, skill: Skill): string {
  return ui.skills.progressAria.replace('{name}', skill.name).replace('{level}', String(skill.level))
}

export function categoryLabel(ui: UIStrings, category: ProjectCategory): string {
  return ui.projects.filters[category] ?? category
}

export function formatYears(value: number, lang: 'fr' | 'en'): string {
  return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    maximumFractionDigits: 1,
  }).format(value)
}

export const SKILL_CATEGORIES = ['languages', 'frameworks', 'databases', 'devops'] as const

export type SkillCategory = (typeof SKILL_CATEGORIES)[number]

export const PROJECT_FILTERS: Array<'all' | ProjectCategory> = [
  'all',
  'web',
  'mobile',
  'api',
  'outils',
  'desktop',
]
