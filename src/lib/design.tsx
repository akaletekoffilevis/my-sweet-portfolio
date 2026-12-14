import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { fallbackSettings, getSettings } from './api'
import type { Settings } from '../types'

interface DesignContextValue {
  settings: Settings
  ready: boolean
}

const DesignContext = createContext<DesignContextValue | null>(null)

export function DesignProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(fallbackSettings)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let active = true
    const load = () => {
      getSettings()
        .then((next) => {
          if (!active) return
          setSettings(next)
          setReady(true)
        })
        .catch(() => {})
    }
    load()
    const interval = window.setInterval(load, 6000)
    return () => {
      active = false
      window.clearInterval(interval)
    }
  }, [])

  const value = useMemo<DesignContextValue>(() => ({ settings, ready }), [settings, ready])
  return <DesignContext.Provider value={value}>{children}</DesignContext.Provider>
}

export function useActiveDesign(): DesignContextValue & { activeDesign: 'playful' } {
  const value = useContext(DesignContext)
  if (!value) throw new Error('useActiveDesign must be used inside <DesignProvider>.')
  return { ...value, activeDesign: 'playful' }
}
