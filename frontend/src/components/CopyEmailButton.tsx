import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useSite } from '../lib/site'

interface CopyEmailButtonProps {
  variant?: 'editorial' | 'playful'
  className?: string
}

export function CopyEmailButton({ variant = 'editorial', className = '' }: CopyEmailButtonProps) {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const email = content.profile[lang].socials.email
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  if (!email) return null

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      if (timer.current) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const styles =
    variant === 'playful'
      ? 'rounded-full border-2 border-ink bg-white dark:bg-zinc-900 px-4 py-2 font-play text-sm font-bold hover:bg-lemon'
      : 'border border-ink/25 bg-transparent px-3 py-2 text-xs font-semibold hover:bg-ink hover:text-white'

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${styles} ${className}`}
      aria-live="polite"
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      <span>{copied ? ui.contact.copied : ui.contact.copy}</span>
      <span className="sr-only"> {email}</span>
    </button>
  )
}
