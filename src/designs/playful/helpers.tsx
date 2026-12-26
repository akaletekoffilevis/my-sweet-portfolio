import type { ReactNode } from 'react'

export function Smiley({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="none">
      <circle cx="100" cy="100" r="88" fill="#FFE66D" stroke="#141414" strokeWidth="4" />
      <circle cx="70" cy="82" r="8" fill="#141414" />
      <circle cx="130" cy="82" r="8" fill="#141414" />
      <path
        d="M62 124c10 18 26 27 38 27s28-9 38-27"
        stroke="#141414"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M30 52l7 14 15 2-11 11 3 16-14-8-14 8 3-16-11-11 15-2 7-14Z" fill="#FF4D4D" stroke="#141414" strokeWidth="2" />
    </svg>
  )
}

export function Sticker({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white dark:bg-zinc-900 px-3 py-1 font-play text-[11px] font-bold ${className}`}
    >
      {children}
    </span>
  )
}

export interface SectionHeadProps {
  eyebrow: string
  title: string
  description?: string
  action?: ReactNode
  light?: boolean
}

export function SectionHead({ eyebrow, title, description, action, light = false }: SectionHeadProps) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="font-hand text-2xl leading-none text-coral-deep">{eyebrow}</p>
        <h2
          className={`mt-2 font-play text-[clamp(2.3rem,5.5vw,4.8rem)] font-extrabold leading-[0.88] tracking-[-0.055em] ${
            light ? 'text-white dark:text-zinc-100' : 'text-ink'
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p className={`mt-4 max-w-xl text-sm leading-relaxed ${light ? 'text-white dark:text-zinc-100/65' : 'text-ink/65'}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
