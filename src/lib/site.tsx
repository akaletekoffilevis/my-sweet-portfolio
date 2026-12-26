import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getContent, getSettings, localContent, fallbackSettings } from './api'
import type { Content, Lang } from '../types'

interface SiteContextValue {
  content: Content
  lang: Lang
  setLang: (lang: Lang) => void
  ready: boolean
  siteTitle: string
}

const SiteContext = createContext<SiteContextValue | null>(null)

const LANG_STORAGE_KEY = 'portfolio.lang'

function readUrlLang(search: string): Lang | null {
  const value = new URLSearchParams(search).get('lang')
  return value === 'fr' || value === 'en' ? value : null
}

function readStoredLang(): Lang | null {
  try {
    const value = window.localStorage.getItem(LANG_STORAGE_KEY)
    return value === 'fr' || value === 'en' ? value : null
  } catch {
    return null
  }
}

function storeLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    // Storage can be unavailable in private browsing contexts.
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [lang, setLangState] = useState<Lang>(
    () => readUrlLang(window.location.search) ?? readStoredLang() ?? 'fr',
  )
  const [content, setContent] = useState<Content>(localContent)
  const [hasLoaded, setHasLoaded] = useState(false)
  const [siteTitle, setSiteTitle] = useState<string>(fallbackSettings.siteTitle)

  useEffect(() => {
    let active = true
    getSettings().then((settings) => {
      if (!active) return
      if (!readStoredLang()) {
        setLangState((current) => (current === 'fr' ? settings.defaultLang : current))
      }
      setSiteTitle(settings.siteTitle)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const fromUrl = readUrlLang(location.search)
    if (!fromUrl) return
    storeLang(fromUrl)
    setLangState(fromUrl)
  }, [location.search])

  useEffect(() => {
    let active = true
    getContent(lang).then((next) => {
      if (!active) return
      setContent(next)
      setHasLoaded(true)
    })
    return () => {
      active = false
    }
  }, [lang])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback(
    (next: Lang) => {
      storeLang(next)
      setLangState(next)
      const params = new URLSearchParams(window.location.search)
      params.set('lang', next)
      navigate(
        { pathname: location.pathname, search: params.toString(), hash: location.hash },
        { replace: true },
      )
    },
    [location.hash, location.pathname, navigate],
  )

  const value = useMemo<SiteContextValue>(
    () => ({ content, lang, setLang, ready: hasLoaded, siteTitle }),
    [content, lang, setLang, hasLoaded, siteTitle],
  )

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite(): SiteContextValue {
  const value = useContext(SiteContext)
  if (!value) throw new Error('useSite must be used inside <SiteProvider>.')
  return value
}
