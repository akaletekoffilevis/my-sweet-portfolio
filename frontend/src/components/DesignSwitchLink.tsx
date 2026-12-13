import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useActiveDesign } from '../lib/design'
import { useSite } from '../lib/site'

interface DesignSwitchLinkProps {
  className?: string
}

export function DesignSwitchLink({ className = '' }: DesignSwitchLinkProps) {
  const { activeDesign } = useActiveDesign()
  const { lang } = useSite()
  const location = useLocation()
  const target = activeDesign === 'editorial' ? 'playful' : 'editorial'
  const params = new URLSearchParams(location.search)
  params.set('design', target)

  const label =
    lang === 'fr'
      ? target === 'playful'
        ? 'Voir la version ludique'
        : 'Voir la version éditoriale'
      : target === 'playful'
        ? 'View the playful version'
        : 'View the editorial version'

  return (
    <Link
      to={{ pathname: location.pathname, search: `?${params.toString()}`, hash: location.hash }}
      className={`inline-flex items-center gap-1.5 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 ${className}`}
    >
      {label}
      <ArrowUpRight size={14} aria-hidden="true" />
    </Link>
  )
}
