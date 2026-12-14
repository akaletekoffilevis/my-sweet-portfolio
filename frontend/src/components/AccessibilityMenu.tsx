import { useEffect, useState } from 'react'
import { Accessibility, Minus, Plus, RotateCcw } from 'lucide-react'

const SIZES = [
  { label: 'Petit', value: '0.9rem' },
  { label: 'Normal', value: '1rem' },
  { label: 'Grand', value: '1.15rem' },
  { label: 'Très grand', value: '1.3rem' },
]

export function AccessibilityMenu() {
  const [open, setOpen] = useState(false)
  const [sizeIndex, setSizeIndex] = useState(1)

  useEffect(() => {
    const stored = window.localStorage.getItem('a11y.textSize')
    const idx = SIZES.findIndex((s) => s.value === stored)
    if (idx >= 0) setSizeIndex(idx)
  }, [])

  useEffect(() => {
    document.documentElement.style.fontSize = SIZES[sizeIndex].value
    try { window.localStorage.setItem('a11y.textSize', SIZES[sizeIndex].value) } catch { /* ignore */ }
  }, [sizeIndex])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Options d'accessibilité"
        title="Accessibilité"
        className="fixed left-3 top-1/2 z-40 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-md transition-all hover:scale-105 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-white/20 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
      >
        <Accessibility size={18} aria-hidden="true" />
      </button>

      {open && (
        <div className="fixed left-16 top-1/2 z-50 -translate-y-1/2 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Accessibilité</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Taille du texte</p>
          <div className="mt-3 flex items-center gap-2">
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
          <button
            type="button"
            onClick={() => setSizeIndex(1)}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            <RotateCcw size={12} aria-hidden="true" />
            Réinitialiser
          </button>
        </div>
      )}
    </>
  )
}
