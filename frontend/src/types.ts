export type Lang = 'fr' | 'en'

export type DesignName = 'editorial' | 'playful' | 'minimal' | 'brutalist' | 'corporate' | 'swiss' | 'magazine' | 'terminal' | 'soft' | 'glass' | 'retro' | 'earthy'

export type ProjectCategory = 'web' | 'mobile' | 'api' | 'outils' | 'desktop'

export interface Socials {
  github?: string
  linkedin?: string
  email?: string
  whatsapp?: string
}

export interface Metric {
  label: string
  value: string
  desc: string
}

export interface Profile {
  name: string
  title: string
  location: string
  bio: string
  avatarUrl: string
  phone: string
  socials: Socials
  certUrl?: string
  cvUrl?: string
  metrics: Metric[]
}

export interface Skill {
  name: string
  category: 'languages' | 'frameworks' | 'databases' | 'devops'
  level: number
  experienceYears: number
  icon: string
  description: string
}

export interface Project {
  id: string
  category: ProjectCategory
  title: string
  period: string
  description: string
  techStack: string[]
  githubUrl?: string
  demoUrl?: string
  liveUrl?: string
}

export interface Certification {
  id: string
  issuer: string
  title: string
  date: string
  kind: 'image' | 'pdf'
  file: string
  url?: string
}

export interface Service {
  title: string
  icon: string
  desc: string
  tech: string
}

export interface TimelineItem {
  period: string
  title: string
  desc: string
  tags: string[]
  current?: boolean
}

export interface MethodStep {
  step: string
  title: string
  desc: string
}

export interface SoftSkill {
  icon: string
  title: string
  desc: string
}

export interface Testimonial {
  id?: string
  name?: string
  role?: string
  text?: string
  avatarUrl?: string
}

export interface Post {
  id?: string
  title?: string
  excerpt?: string
  date?: string
  url?: string
}

export interface NavStrings {
  home: string
  projects: string
  about: string
  services: string
  skills: string
  certifications: string
  contact: string
  mainAria: string
  mobileAria: string
  menu: string
  close: string
  navigation: string
  role: string
}

export interface HomeStrings {
  kicker: string
  leadBefore: string
  leadAfter: string
  ctaProjects: string
  ctaContact: string
  ctaCv: string
  featuredTitle: string
  featuredMeta: string
  featuredAll: string
  servicesAll: string
  svcWebTitle: string
  svcWebDesc: string
  svcMobileTitle: string
  svcMobileDesc: string
  svcCustomTitle: string
  svcCustomDesc: string
  ctaBandTitle: string
  ctaBandDesc: string
  ctaBandBtn: string
  certsLink: string
  seoTitle: string
  seoDesc: string
}

export interface AboutStrings {
  heroTitle: string
  bioLead: string
  timelineTitle: string
  timelineMeta: string
  present: string
  softTitle: string
  softMeta: string
  seoTitle: string
  seoDesc: string
}

export interface MethodStrings {
  methodTitle: string
  methodMeta: string
}

export interface ServicesPageStrings extends MethodStrings {
  lead: string
  seoTitle: string
  seoDesc: string
  ctaTitle: string
  ctaDesc: string
  ctaBtn: string
}

export interface ContactPageStrings {
  heroTitle: string
  availability: string
  lead: string
  seoTitle: string
  seoDesc: string
}

export interface BioStrings {
  available: string
  contact: string
  downloadCv: string
  portraitAlt: string
  figPortrait: string
  tagline: string
}

export interface ProjectFilterStrings {
  all: string
  web: string
  mobile: string
  api: string
  outils: string
  desktop: string
}

export interface ProjectStrings {
  filters: ProjectFilterStrings
  filterAria: string
  detail: string
  openAria: string
  live: string
  demo: string
  source: string
  tech: string
  close: string
  prev: string
  next: string
  previewAlt: string
}

export interface SkillStrings {
  meta: string
  filterAria: string
  all: string
  languages: string
  frameworks: string
  databases: string
  devops: string
  catLabels: Record<'languages' | 'frameworks' | 'databases' | 'devops', string>
  years: string
  progressAria: string
}

export interface CertStrings {
  meta: string
  alt: string
  previewUnavailable: string
  openCertAria: string
  verify: string
  viewPdf: string
  lightboxTitle: string
  lightboxClose: string
  prev: string
  next: string
}

export interface ContactStepStrings {
  nextTitle: string
  nextSteps: string[]
}

export interface ContactFormStrings {
  form: string
  details: string
  socials: string
  formTitle: string
  formHint: string
  phone: string
  replyTime: string
  timezone: string
  whatsappMsg: string
  copy: string
  copied: string
  nextTitle: string
  nextSteps: string[]
  errName: string
  errEmail: string
  errEmailInvalid: string
  errMessage: string
  messageMax: string
  successTitle: string
  successSub: string
  errorSub: string
  netError: string
  fallbackError: string
  honeypotLabel: string
  name: string
  email: string
  whatsapp: string
  optional: string
  subject: string
  message: string
  chooseSubject: string
  yourName: string
  yourEmail: string
  yourWhatsapp: string
  yourMessage: string
  sending: string
  send: string
  cvTitle: string
  cvDesc: string
  download: string
  subjects: string[]
}

export interface FooterStrings {
  githubAria: string
  linkedinAria: string
  emailAria: string
  whatsappAria: string
}

export interface UIStrings {
  nav: NavStrings
  home: HomeStrings
  projetsPage: {
    lead: string
    seoTitle: string
    seoDesc: string
  }
  about: AboutStrings
  servicesPage: ServicesPageStrings
  contactPage: ContactPageStrings
  theme: {
    light: string
    dark: string
  }
  langLabel: string
  skipLink: string
  scrollToTop: string
  bio: BioStrings
  projects: ProjectStrings
  services: {
    meta: string
  }
  skills: SkillStrings
  certs: CertStrings
  contact: ContactFormStrings
  footer: FooterStrings
}

export interface Content {
  version: number
  generatedAt: string
  defaultLang: Lang
  profile: Record<Lang, Profile>
  skills: Record<Lang, Skill[]>
  projects: Record<Lang, Project[]>
  certifications: Record<Lang, Certification[]>
  services: Record<Lang, Service[]>
  timeline: Record<Lang, TimelineItem[]>
  method: Record<Lang, MethodStep[]>
  softSkills: Record<Lang, SoftSkill[]>
  ui: Record<Lang, UIStrings>
  testimonials: Record<Lang, Testimonial[]>
  posts: Record<Lang, Post[]>
}

export interface Settings {
  activeDesign: DesignName
  defaultLang: Lang
  siteTitle: string
}

export interface MessagePayload {
  name: string
  email: string
  subject?: string
  whatsapp?: string
  message: string
  _hp?: string
  _ts?: string
}

export interface SendResult {
  success: boolean
  message?: string
}
