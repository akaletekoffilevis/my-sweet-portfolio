import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ArrowUp, Menu, X } from 'lucide-react'
import { LanguageSwitcher } from '../../components/LanguageSwitcher'
import { ThemeSwitcher } from '../../components/ThemeSwitcher'
import { SocialLinks } from '../../components/SocialLinks'
import { useSite } from '../../lib/site'

function TerminalHeader() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.search, location.hash])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const allLinks = [
    { label: ui.nav.home, to: '/#home' },
    { label: ui.nav.about, to: '/#about' },
    { label: ui.nav.projects, to: '/projets' },
    { label: ui.nav.services, to: '/#services' },
    { label: ui.nav.skills, to: '/#skills' },
    { label: ui.nav.certifications, to: '/#certifications' },
    { label: ui.nav.contact, to: '/#contact' },
  ]

  return (
    <>
      <div className="border-b border-green-500/30 bg-black px-4 py-1 font-mono text-[11px] text-green-500/70">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between">
          <span>~/portfolio — bash — 80×24</span>
          <span className="hidden sm:inline">session: active · lang: {lang}</span>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-green-500/30 bg-zinc-950/98 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            to="/#home"
            aria-label={ui.nav.home}
            className="group flex items-center gap-2 font-mono text-sm font-bold text-green-400 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span className="text-green-500">❯</span>
            <span>koffi@portfolio</span>
            <span className="animate-pulse text-green-500">_</span>
          </Link>

          <nav aria-label={ui.nav.mainAria} className="hidden items-center gap-1 md:flex">
            {allLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-3 py-1.5 font-mono text-xs text-green-400/70 transition-colors hover:bg-green-500/10 hover:text-green-400 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher variant="playful" />
            <ThemeSwitcher />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="terminal-mobile-nav"
              aria-label={open ? ui.nav.close : ui.nav.menu}
              className="inline-flex h-9 w-9 items-center justify-center border border-green-500/30 text-green-400 transition-colors hover:bg-green-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden"
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <div id="terminal-mobile-nav" className="border-t border-green-500/30 bg-zinc-950 px-4 pb-6 pt-4 md:hidden">
            <nav aria-label={ui.nav.mobileAria} className="flex flex-col gap-1">
              {allLinks.map((item, index) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center gap-2 border border-green-500/20 px-3 py-2 font-mono text-xs text-green-400/80 transition-colors hover:bg-green-500/10 hover:text-green-400"
                >
                  <span className="text-green-500/50">{String(index).padStart(2, '0')}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}

function TerminalFooter() {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
  const ui = content.ui[lang]
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-green-500/30 bg-black">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs text-green-500/50">$ whoami</p>
            <p className="mt-2 font-mono text-lg font-bold text-green-400">{profile.name}</p>
            <p className="mt-1 font-mono text-xs text-green-400/60">{profile.title}</p>
            <div className="mt-4">
              <SocialLinks variant="plain" className="text-green-400/70" />
            </div>
          </div>
          <div>
            <p className="font-mono text-xs text-green-500/50">$ ls ./pages</p>
            <ul className="mt-2 space-y-1 font-mono text-xs">
              <li><Link to="/#about" className="text-green-400/70 hover:text-green-400 hover:underline">{ui.nav.about}</Link></li>
              <li><Link to="/projets" className="text-green-400/70 hover:text-green-400 hover:underline">{ui.nav.projects}</Link></li>
              <li><Link to="/#services" className="text-green-400/70 hover:text-green-400 hover:underline">{ui.nav.services}</Link></li>
              <li><Link to="/#skills" className="text-green-400/70 hover:text-green-400 hover:underline">{ui.nav.skills}</Link></li>
              <li><Link to="/#contact" className="text-green-400/70 hover:text-green-400 hover:underline">{ui.nav.contact}</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs text-green-500/50">$ cat contact.txt</p>
            <ul className="mt-2 space-y-1 font-mono text-xs text-green-400/70">
              {profile.socials.email ? <li><a href={`mailto:${profile.socials.email}`} className="hover:text-green-400 hover:underline">{profile.socials.email}</a></li> : null}
              <li><a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="hover:text-green-400 hover:underline">{profile.phone}</a></li>
              <li>{profile.location}</li>
              <li>{ui.contact.timezone}</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-green-500/20 pt-4 font-mono text-[10px] text-green-500/40">
          © {year} {profile.name} · {ui.contact.replyTime}
        </div>
      </div>
    </footer>
  )
}

function TerminalBackToTop() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!visible) return null
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      }}
      aria-label={ui.scrollToTop}
      className="fixed bottom-6 right-6 z-40 inline-flex h-10 w-10 items-center justify-center border border-green-500 bg-zinc-950 text-green-400 transition-colors hover:bg-green-500 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <ArrowUp size={16} aria-hidden="true" />
    </button>
  )
}

export function TerminalLayout() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]

  useEffect(() => {
    const theme = document.querySelector('meta[name="theme-color"]')
    theme?.setAttribute('content', '#0a0a0a')
  }, [])

  return (
    <div className="min-h-screen bg-zinc-950 font-mono text-green-400">
      <a href="#main" className="skip-link">
        {ui.skipLink}
      </a>
      <TerminalHeader />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <TerminalFooter />
      <TerminalBackToTop />
    </div>
  )
}
