import localPortfolio from '../content/portfolio.json'
import type {
  Certification,
  Content,
  DesignName,
  Lang,
  MessagePayload,
  MethodStep,
  Post,
  Profile,
  Project,
  SendResult,
  Service,
  Settings,
  Skill,
  SoftSkill,
  Testimonial,
  TimelineItem,
  UIStrings,
} from '../types'

export const localContent = localPortfolio as unknown as Content

const envApiUrl = import.meta.env.VITE_API_URL as string | undefined
export const API_BASE = (envApiUrl ?? 'http://localhost:5080').replace(/\/+$/, '')

export const fallbackSettings: Settings = {
  activeDesign: 'editorial',
  defaultLang: 'fr',
  siteTitle: 'Koffi Lévis AKALETE — Développeur Full Stack Junior',
}

export class ApiError extends Error {
  network: boolean
  status?: number

  constructor(message: string, options: { network?: boolean; status?: number } = {}) {
    super(message)
    this.name = 'ApiError'
    this.network = options.network ?? false
    this.status = options.status
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isDesignName(value: unknown): value is DesignName {
  return value === 'editorial' || value === 'playful'
}

function isLang(value: unknown): value is Lang {
  return value === 'fr' || value === 'en'
}

async function fetchJson(path: string, init: RequestInit = {}, timeoutMs = 4000): Promise<unknown> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init.headers ?? {}),
      },
      signal: controller.signal,
    })

    if (!response.ok) {
      let details = ''
      try {
        const body: unknown = await response.json()
        if (isRecord(body) && typeof body.error === 'string') details = body.error
        if (isRecord(body) && typeof body.message === 'string') details = body.message
      } catch {
        // The API may answer with plain text or an empty body.
      }
      throw new ApiError(details || `Requête refusée (${response.status}).`, {
        status: response.status,
      })
    }

    return (await response.json()) as unknown
  } catch (error) {
    if (error instanceof ApiError) throw error
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError('Le serveur met trop de temps à répondre.', { network: true })
    }
    throw new ApiError('Impossible de joindre le serveur.', { network: true })
  } finally {
    clearTimeout(timer)
  }
}

function unwrapRecord(payload: unknown, key: string): Record<string, unknown> | null {
  if (!isRecord(payload)) return null
  if (isRecord(payload[key])) return payload[key]
  if (isRecord(payload.data)) {
    if (isRecord(payload.data[key])) return payload.data[key]
    if (key === 'data') return payload.data
  }
  return payload
}

function looksLikeFullContent(value: unknown): value is Content {
  if (!isRecord(value)) return false
  return (
    isRecord(value.profile) &&
    (isRecord(value.profile.fr) || isRecord(value.profile.en)) &&
    isRecord(value.ui) &&
    (isRecord(value.ui.fr) || isRecord(value.ui.en)) &&
    isRecord(value.projects)
  )
}

function mergeLanguagePayload(payload: unknown, lang: Lang): Content {
  if (looksLikeFullContent(payload)) return payload
  if (isRecord(payload) && looksLikeFullContent(payload.content)) return payload.content

  let source: Record<string, unknown> | null = null

  if (isRecord(payload)) {
    if (isRecord(payload.content)) source = payload.content
    else if (isRecord(payload.data)) source = payload.data
    else if (isRecord(payload[lang])) source = payload[lang] as Record<string, unknown>
    else source = payload
  }

  if (!source) return localContent

  const base = localContent
  const profile = isRecord(source.profile) ? (source.profile as unknown as Profile) : null
  const ui = isRecord(source.ui) ? (source.ui as unknown as UIStrings) : null

  return {
    ...base,
    defaultLang: isLang(source.defaultLang) ? source.defaultLang : base.defaultLang,
    profile: { ...base.profile, [lang]: profile ?? base.profile[lang] },
    skills: {
      ...base.skills,
      [lang]: Array.isArray(source.skills) ? (source.skills as Skill[]) : base.skills[lang],
    },
    projects: {
      ...base.projects,
      [lang]: Array.isArray(source.projects) ? (source.projects as Project[]) : base.projects[lang],
    },
    certifications: {
      ...base.certifications,
      [lang]: Array.isArray(source.certifications)
        ? (source.certifications as Certification[])
        : base.certifications[lang],
    },
    services: {
      ...base.services,
      [lang]: Array.isArray(source.services) ? (source.services as Service[]) : base.services[lang],
    },
    timeline: {
      ...base.timeline,
      [lang]: Array.isArray(source.timeline) ? (source.timeline as TimelineItem[]) : base.timeline[lang],
    },
    method: {
      ...base.method,
      [lang]: Array.isArray(source.method) ? (source.method as MethodStep[]) : base.method[lang],
    },
    softSkills: {
      ...base.softSkills,
      [lang]: Array.isArray(source.softSkills) ? (source.softSkills as SoftSkill[]) : base.softSkills[lang],
    },
    ui: { ...base.ui, [lang]: ui ?? base.ui[lang] },
    testimonials: {
      ...base.testimonials,
      [lang]: Array.isArray(source.testimonials)
        ? (source.testimonials as Testimonial[])
        : base.testimonials[lang],
    },
    posts: {
      ...base.posts,
      [lang]: Array.isArray(source.posts) ? (source.posts as Post[]) : base.posts[lang],
    },
  }
}

export async function getSettings(): Promise<Settings> {
  try {
    const payload = await fetchJson('/api/settings', {}, 2500)
    const record = unwrapRecord(payload, 'settings') ?? {}
    const activeDesign = isDesignName(record.activeDesign)
      ? record.activeDesign
      : fallbackSettings.activeDesign
    const defaultLang = isLang(record.defaultLang) ? record.defaultLang : fallbackSettings.defaultLang
    const siteTitle =
      typeof record.siteTitle === 'string' && record.siteTitle.trim().length > 0
        ? record.siteTitle.trim()
        : fallbackSettings.siteTitle

    return { activeDesign, defaultLang, siteTitle }
  } catch {
    return { ...fallbackSettings }
  }
}

export async function getContent(lang: Lang): Promise<Content> {
  try {
    const payload = await fetchJson(`/api/content/${lang}`, {}, 5000)
    const merged = mergeLanguagePayload(payload, lang)
    return merged
  } catch {
    return localContent
  }
}

export async function sendMessage(payload: MessagePayload): Promise<SendResult> {
  let payloadResult: unknown

  try {
    payloadResult = await fetchJson(
      '/api/messages',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      12000,
    )
  } catch (error) {
    if (error instanceof ApiError) throw error
    throw new ApiError('Impossible de joindre le serveur.', { network: true })
  }

  if (!isRecord(payloadResult)) {
    throw new ApiError('Réponse inattendue du serveur.')
  }

  if (payloadResult.success === false) {
    throw new ApiError(
      typeof payloadResult.error === 'string'
        ? payloadResult.error
        : typeof payloadResult.message === 'string'
          ? payloadResult.message
          : 'Le message n’a pas pu être envoyé.',
    )
  }

  return {
    success: true,
    message: typeof payloadResult.message === 'string' ? payloadResult.message : undefined,
  }
}
