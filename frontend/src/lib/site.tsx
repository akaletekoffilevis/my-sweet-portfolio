import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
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
  const [lang, setLangState] = useState<Lang>(() => readStoredLang() ?? 'fr')
  const [content, setContent] = useState<Content>(localContent)
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    if (!designReady) return
    if (readStoredLang()) return
    setLangState((current) => (current === 'fr' ? settings.defaultLang : current))
  }, [designReady, settings.defaultLang])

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

  const setLang = useCallback((next: Lang) => {
    storeLang(next)
    setLangState(next)
  }, [])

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
