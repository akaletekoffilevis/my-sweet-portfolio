import { useEffect, useState } from 'react'
import { Accessibility, Eye, Minus, Plus, RotateCcw, Type } from 'lucide-react'

const SIZES = [
  { label: 'Petit', value: '0.9rem' },
  { label: 'Normal', value: '1rem' },
  { label: 'Grand', value: '1.15rem' },
  { label: 'Très grand', value: '1.3rem' },
]

export function AccessibilityMenu() {
  const [open, setOpen] = useState(false)
  const [sizeIndex, setSizeIndex] = useState(1)
  const [highContrast, setHighContrast] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [dyslexicFont, setDyslexicFont] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem('a11y.textSize')
    const idx = SIZES.findIndex((s) => s.value === stored)
    if (idx >= 0) setSizeIndex(idx)
    setHighContrast(window.localStorage.getItem('a11y.highContrast') === 'true')
    setReducedMotion(window.localStorage.getItem('a11y.reducedMotion') === 'true')
    setDyslexicFont(window.localStorage.getItem('a11y.dyslexicFont') === 'true')
  }, [])

  useEffect(() => {
    document.documentElement.style.fontSize = SIZES[sizeIndex].value
    try { window.localStorage.setItem('a11y.textSize', SIZES[sizeIndex].value) } catch { /* ignore */ }
  }, [sizeIndex])

  useEffect(() => {
    document.documentElement.classList.toggle('a11y-high-contrast', highContrast)
    try { window.localStorage.setItem('a11y.highContrast', String(highContrast)) } catch { /* ignore */ }
  }, [highContrast])

  useEffect(() => {
    document.documentElement.classList.toggle('a11y-reduced-motion', reducedMotion)
    try { window.localStorage.setItem('a11y.reducedMotion', String(reducedMotion)) } catch { /* ignore */ }
  }, [reducedMotion])

  useEffect(() => {
    document.documentElement.classList.toggle('a11y-dyslexic', dyslexicFont)
    try { window.localStorage.setItem('a11y.dyslexicFont', String(dyslexicFont)) } catch { /* ignore */ }
  }, [dyslexicFont])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Options d'accessibilité"
        title="Accessibilité"
        className="fixed left-3 top-1/2 z-40 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white dark:bg-zinc-900 text-slate-700 shadow-md transition-all hover:scale-105 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-white/20 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
      >
        <Accessibility size={18} aria-hidden="true" />
      </button>

      {open && (
        <div className="fixed left-16 top-1/2 z-50 -translate-y-1/2 w-72 rounded-xl border border-slate-200 bg-white dark:bg-zinc-900 p-5 shadow-xl dark:border-white/10 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Accessibilité</h2>

          <div className="mt-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">Taille du texte</p>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSizeIndex((i) => Math.max(0, i - 1))}
                disabled={sizeIndex === 0}
                aria-label="Réduire la taille du texte"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:border-white/20 dark:text-slate-300 dark:hover:bg-zinc-800"
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <div className="flex-1 text-center text-sm font-medium text-slate-900 dark:text-white">
                {SIZES[sizeIndex].label}
              </div>
              <button
                type="button"
                onClick={() => setSizeIndex((i) => Math.min(SIZES.length - 1, i + 1))}
                disabled={sizeIndex === SIZES.length - 1}
                aria-label="Augmenter la taille du texte"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:border-white/20 dark:text-slate-300 dark:hover:bg-zinc-800"
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <label className="flex items-center justify-between gap-3 text-sm text-slate-700 dark:text-slate-200">
              <span className="flex items-center gap-2">
                <Eye size={14} aria-hidden="true" />
                Contraste élevé
              </span>
              <input type="checkbox" checked={highContrast} onChange={(e) => setHighContrast(e.target.checked)} className="h-4 w-4 rounded border-slate-300" />
            </label>
            <label className="flex items-center justify-between gap-3 text-sm text-slate-700 dark:text-slate-200">
              <span className="flex items-center gap-2">
                <Type size={14} aria-hidden="true" />
                Police dyslexie
              </span>
              <input type="checkbox" checked={dyslexicFont} onChange={(e) => setDyslexicFont(e.target.checked)} className="h-4 w-4 rounded border-slate-300" />
            </label>
            <label className="flex items-center justify-between gap-3 text-sm text-slate-700 dark:text-slate-200">
              <span>Réduire les animations</span>
              <input type="checkbox" checked={reducedMotion} onChange={(e) => setReducedMotion(e.target.checked)} className="h-4 w-4 rounded border-slate-300" />
            </label>
          </div>

          <button
            type="button"
            onClick={() => { setSizeIndex(1); setHighContrast(false); setReducedMotion(false); setDyslexicFont(false) }}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            <RotateCcw size={12} aria-hidden="true" />
            Réinitialiser tout
          </button>
        </div>
      )}
    </>
  )
}
