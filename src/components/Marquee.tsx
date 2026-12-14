import { Star } from 'lucide-react'

interface MarqueeProps {
  items: string[]
  label: string
  className?: string
}

function MarqueeRow({ items, hidden }: { items: string[]; hidden: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8 font-play text-sm font-bold uppercase tracking-[0.16em] sm:text-base"
    >
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 whitespace-nowrap">
          <span>{item}</span>
          <Star className="h-4 w-4 fill-lemon text-lemon" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
}

export function Marquee({ items, label, className = '' }: MarqueeProps) {
  return (
    <div className={`play-marquee ${className}`} role="region" aria-label={label}>
      <div className="play-marquee-track">
        <MarqueeRow items={items} hidden={false} />
        <MarqueeRow items={items} hidden />
      </div>
    </div>
  )
}
