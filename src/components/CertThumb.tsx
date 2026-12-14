import { useState } from 'react'
import { FileText } from 'lucide-react'
import type { Certification } from '../types'

interface CertThumbProps {
  cert: Certification
  alt: string
  unavailableLabel: string
  className?: string
}

export function CertThumb({ cert, alt, unavailableLabel, className = '' }: CertThumbProps) {
  const [failed, setFailed] = useState(false)

  if (cert.kind === 'pdf' || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-ink/[0.04] text-ink/55 ${className}`}
      >
        <FileText size={28} strokeWidth={1.5} aria-hidden="true" />
        <span className="px-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em]">
          {cert.kind === 'pdf' ? 'PDF' : unavailableLabel}
        </span>
      </div>
    )
  }

  return (
    <img
      src={cert.file}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
