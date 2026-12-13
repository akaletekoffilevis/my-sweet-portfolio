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
import { getContent, localContent } from './api'
import { useActiveDesign } from './design'
import type { Content, Lang } from '../types'

interface SiteContextValue {
  content: Content
  lang: Lang
  setLang: (lang: Lang) => void
  ready: boolean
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
  const { settings, ready: designReady } = useActiveDesign()
  const location = useLocation()
  const navigate = useNavigate()
  const [lang, setLangState] = useState<Lang>(
    () => readUrlLang(window.location.search) ?? readStoredLang() ?? 'fr',
  )
  const [content, setContent] = useState<Content>(localContent)
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    if (!designReady) return
    if (readStoredLang()) return
    setLangState((current) => (current === 'fr' ? settings.defaultLang : current))
  }, [designReady, settings.defaultLang])

  useEffect(() => {
    const fromUrl = readUrlLang(location.search)
    if (!fromUrl) return
    storeLang(fromUrl)
    setLangState(fromUrl)
  }, [location.search])

  useEffect(() => {
    if (!designReady) return
    let active = true
    getContent(lang).then((next) => {
      if (!active) return
      setContent(next)
      setHasLoaded(true)
    })
    return () => {
      active = false
    }
  }, [designReady, lang])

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
    () => ({ content, lang, setLang, ready: designReady && hasLoaded }),
    [content, lang, setLang, designReady, hasLoaded],
  )

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite(): SiteContextValue {
  const value = useContext(SiteContext)
  if (!value) throw new Error('useSite must be used inside <SiteProvider>.')
  return value
}
