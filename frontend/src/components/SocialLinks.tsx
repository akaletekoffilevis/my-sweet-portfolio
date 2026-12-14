import { Mail, MessageSquare } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcon'
import { whatsappHref } from '../lib/content'
import { useSite } from '../lib/site'

interface SocialLinksProps {
  variant?: 'editorial' | 'playful' | 'plain'
  className?: string
  iconSize?: number
}

export function SocialLinks({ variant = 'editorial', className = '', iconSize = 17 }: SocialLinksProps) {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
  const ui = content.ui[lang]
  const socials = profile.socials

  const entries = [
    socials.github
      ? {
          key: 'github',
          href: socials.github,
          label: ui.footer.githubAria.replace('{name}', profile.name),
          Icon: GithubIcon,
        }
      : null,
    socials.linkedin
      ? {
          key: 'linkedin',
          href: socials.linkedin,
          label: ui.footer.linkedinAria.replace('{name}', profile.name),
          Icon: LinkedinIcon,
        }
      : null,
    socials.email
      ? {
          key: 'email',
          href: `mailto:${socials.email}`,
          label: ui.footer.emailAria.replace('{name}', profile.name),
          Icon: Mail,
        }
      : null,
    profile.phone
      ? {
          key: 'whatsapp',
          href: whatsappHref(profile.phone, ui.contact.whatsappMsg),
          label: ui.footer.whatsappAria.replace('{name}', profile.name),
          Icon: MessageSquare,
        }
      : null,
  ].filter((entry): entry is NonNullable<typeof entry> => entry !== null)

  const styles =
    variant === 'playful'
      ? 'rounded-full border-2 border-ink bg-white dark:bg-zinc-900 shadow-[2px_2px_0_0_#141414] hover:-translate-y-0.5 hover:bg-lemon hover:shadow-[3px_3px_0_0_#141414] dark:border-white/30 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700'
      : variant === 'plain'
        ? 'text-current hover:text-coral-deep'
        : 'border border-ink/20 bg-white dark:bg-zinc-900/70 hover:bg-ink hover:text-white'

  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {entries.map(({ key, href, label, Icon }) => {
        const external = href.startsWith('http')
        return (
          <li key={key}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              className={`inline-flex h-10 w-10 items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${styles}`}
            >
              <Icon size={iconSize} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
