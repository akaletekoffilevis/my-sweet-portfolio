import { useSite } from '../lib/site'

interface LanguageSwitcherProps {
  variant?: 'editorial' | 'playful'
  className?: string
}

export function LanguageSwitcher({ variant = 'editorial', className = '' }: LanguageSwitcherProps) {
  const { content, lang, setLang } = useSite()
  const label = content.ui[lang].langLabel

  if (variant === 'playful') {
    return (
      <div
        role="group"
        aria-label={label}
        className={`inline-flex items-center overflow-hidden rounded-full border-2 border-ink bg-white dark:bg-zinc-900 font-play text-xs font-bold ${className}`}
      >
        {(['fr', 'en'] as const).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            className={`min-w-9 px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              lang === code ? 'bg-ink text-cream' : 'text-ink hover:bg-lemon'
            }`}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex items-center border border-ink/20 bg-white dark:bg-zinc-900/60 p-0.5 ${className}`}
    >
      {(['fr', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`px-2.5 py-1 text-[11px] font-semibold tracking-[0.18em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
            lang === code ? 'bg-ink text-white' : 'text-ink/70 hover:bg-white dark:bg-zinc-900 hover:text-ink'
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
