import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme, type Theme } from '../lib/theme'

const ORDER: Theme[] = ['light', 'dark', 'system']

const LABELS: Record<Theme, { fr: string; en: string }> = {
  light: { fr: 'Clair', en: 'Light' },
  dark: { fr: 'Sombre', en: 'Dark' },
  system: { fr: 'Système', en: 'System' },
}

export function ThemeSwitcher({ className = '' }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor
  const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length]

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Thème : ${LABELS[theme].fr} (cliquer pour ${LABELS[next].fr})`}
      title={`${LABELS[theme].fr} → ${LABELS[next].fr}`}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/30 bg-white dark:bg-zinc-900/60 transition-colors hover:bg-white dark:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-white/20 dark:bg-white/10 dark:hover:bg-white dark:bg-zinc-900/20 ${className}`}
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  )
}
