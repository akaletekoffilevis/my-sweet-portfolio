import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { fallbackSettings, getSettings } from './api'
import type { DesignName, Settings } from '../types'

interface DesignContextValue {
  activeDesign: DesignName
  settings: Settings
  ready: boolean
  isUrlOverride: boolean
}

const DesignContext = createContext<DesignContextValue | null>(null)

const DESIGN_STORAGE_KEY = 'portfolio.design-override'

function isDesignName(value: string | null): value is DesignName {
  return value === 'editorial' || value === 'playful' || value === 'minimal' || value === 'brutalist' || value === 'corporate' || value === 'swiss' || value === 'magazine' || value === 'terminal' || value === 'soft' || value === 'glass' || value === 'retro' || value === 'earthy'
}

function readUrlOverride(search: string): DesignName | null {
  const value = new URLSearchParams(search).get('design')
  return isDesignName(value) ? value : null
}

function readStoredOverride(): DesignName | null {
  try {
    const value = window.sessionStorage.getItem(DESIGN_STORAGE_KEY)
    return isDesignName(value) ? value : null
  } catch {
    return null
  }
}

function storeOverride(value: DesignName): void {
  try {
    window.sessionStorage.setItem(DESIGN_STORAGE_KEY, value)
  } catch {
    // Storage can be unavailable in private browsing contexts.
  }
}

export function DesignProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const [settings, setSettings] = useState<Settings>(fallbackSettings)
  const [ready, setReady] = useState(false)
  const [override, setOverride] = useState<DesignName | null>(
    () => readUrlOverride(window.location.search) ?? readStoredOverride(),
  )

  useEffect(() => {
    let active = true
    const load = () => {
      getSettings()
        .then((next) => {
          if (!active) return
          setSettings(next)
          setReady(true)
        })
        .catch(() => {
          // Keep the last known settings if the API is temporarily unavailable.
        })
    }
    load()
    const interval = window.setInterval(load, 6000)
    return () => {
      active = false
      window.clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    const fromUrl = readUrlOverride(location.search)
    if (fromUrl) {
      setOverride(fromUrl)
      storeOverride(fromUrl)
    }
  }, [location.search])

  const activeDesign = override ?? settings.activeDesign
  const isUrlOverride = readUrlOverride(location.search) !== null

  useEffect(() => {
    document.documentElement.dataset.design = activeDesign
  }, [activeDesign])

  const value = useMemo<DesignContextValue>(
    () => ({ activeDesign, settings, ready, isUrlOverride }),
    [activeDesign, settings, ready, isUrlOverride],
  )

  return <DesignContext.Provider value={value}>{children}</DesignContext.Provider>
}

export function useActiveDesign(): DesignContextValue {
  const value = useContext(DesignContext)
  if (!value) throw new Error('useActiveDesign must be used inside <DesignProvider>.')
  return value
}
