import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { LanguageSwitcher } from '../../components/LanguageSwitcher'
import { SocialLinks } from '../../components/SocialLinks'
import { ThemeSwitcher } from '../../components/ThemeSwitcher'
import { useSite } from '../../lib/site'

function EditorialHeader() {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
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

  const navItems = [
    { label: ui.nav.home, to: '/#home' },
    { label: ui.nav.projects, to: '/projets' },
    { label: ui.nav.about, to: '/#about' },
    { label: ui.nav.services, to: '/#services' },
    { label: ui.nav.skills, to: '/#skills' },
    { label: ui.nav.certifications, to: '/#certifications' },
    { label: ui.nav.contact, to: '/#contact' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-blush/95 backdrop-blur supports-[backdrop-filter]:bg-blush/90">
      <div className="hidden border-b border-ink/15 sm:block">
        <div className="mx-auto flex h-8 max-w-[1320px] items-center justify-between px-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/70 md:px-10">
          <p>{profile.location}</p>
          <div className="flex items-center gap-6">
            <p className="hidden md:block">{ui.contactPage.availability}</p>
            {profile.socials.email ? (
              <a
                href={`mailto:${profile.socials.email}`}
                className="transition-colors hover:text-coral-deep focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {profile.socials.email}
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-5 md:px-10">
        <Link
          to="/#home"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label={ui.nav.home}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink bg-ink font-display text-[11px] font-bold tracking-[0.06em] text-white transition-transform group-hover:-rotate-6">
            KLA
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[15px] font-semibold tracking-[-0.02em]">
              {profile.name}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-ink/60">
              {ui.nav.role}
            </span>
          </span>
        </Link>

        <nav aria-label={ui.nav.mainAria} className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group relative py-2 text-[12px] font-semibold tracking-[0.01em] text-ink/75 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-coral-deep transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <ThemeSwitcher />
          <Link
            to="/#contact"
            className="hidden items-center gap-2 bg-ink px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-coral-deep focus-visible:outline-2 focus-visible:outline-offset-2 sm:inline-flex"
          >
            {ui.bio.contact}
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="editorial-mobile-nav"
            aria-label={open ? ui.nav.close : ui.nav.menu}
            className="inline-flex h-10 w-10 items-center justify-center border border-ink/30 bg-white/60 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="editorial-mobile-nav"
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <button
          type="button"
          aria-label={ui.nav.close}
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label={ui.nav.mobileAria}
          className={`absolute right-0 top-0 flex h-full w-[84vw] max-w-sm flex-col border-l border-ink/20 bg-blush shadow-[-6px_0_24px_rgba(20,20,20,0.18)] transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-ink/15 px-5 py-4">
            <span className="font-display text-sm font-semibold tracking-[-0.02em]">{profile.name}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={ui.nav.close}
              className="inline-flex h-9 w-9 items-center justify-center border border-ink/30 bg-white/70 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={ui.nav.mobileAria} className="flex-1 overflow-y-auto px-5 py-5">
            <ul className="flex flex-col gap-1">
              {navItems.map((item, index) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className="flex items-center justify-between border-b border-ink/10 py-3 text-sm font-semibold transition-colors hover:text-coral-deep focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <span>{item.label}</span>
                    <span className="font-display text-[10px] text-ink/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-ink/15 px-5 py-4">
            <div className="flex items-center justify-between gap-4">
              <SocialLinks variant="plain" className="text-ink/70" />
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-coral-deep focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {ui.bio.contact}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </header>
  )
}

function EditorialFooter() {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
  const ui = content.ui[lang]
  const year = new Date().getFullYear()

  return (
    <footer className="on-dark bg-ink text-white">
      <div className="mx-auto max-w-[1320px] px-5 py-14 md:px-10 md:py-20">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-[1.2fr_0.6fr_0.6fr]">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-coral">
              Portfolio — {year}
            </p>
            <p className="mt-4 max-w-xl font-display text-[clamp(2rem,4.6vw,3.8rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              {profile.name}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">{profile.title}</p>
            <div className="mt-6">
              <SocialLinks variant="plain" className="text-white/80" />
            </div>
          </div>

          <nav aria-label={ui.nav.navigation}>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
              {ui.nav.navigation}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-white/75 transition-colors hover:text-coral">
                  {ui.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/projets" className="text-white/75 transition-colors hover:text-coral">
                  {ui.nav.projects}
                </Link>
              </li>
              <li>
                <Link to="/#about" className="text-white/75 transition-colors hover:text-coral">
                  {ui.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/#skills" className="text-white/75 transition-colors hover:text-coral">
                  {ui.nav.skills}
                </Link>
              </li>
              <li>
                <Link to="/#services" className="text-white/75 transition-colors hover:text-coral">
                  {ui.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="text-white/75 transition-colors hover:text-coral">
                  {ui.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  to="/#certifications"
                  className="text-white/75 transition-colors hover:text-coral"
                >
                  {ui.nav.certifications}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
              {ui.contact.details}
            </h2>
               <ul className="mt-4 space-y-3 text-sm text-white/75">
                 {profile.socials.email ? (
                   <li>
                     <a
                       href={`mailto:${profile.socials.email}`}
                       className="inline-flex items-center gap-2 transition-colors hover:text-coral"
                     >
                       <Mail size={15} className="shrink-0 text-white/80" aria-hidden="true" />
                       {profile.socials.email}
                     </a>
                   </li>
                 ) : null}
                 <li>
                   <a
                     href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                     className="inline-flex items-center gap-2 transition-colors hover:text-coral"
                   >
                     <Phone size={15} className="shrink-0 text-white/80" aria-hidden="true" />
                     {profile.phone}
                   </a>
                 </li>
                 <li className="inline-flex items-center gap-2 text-white/60">
                   <MapPin size={15} className="shrink-0 text-white/80" aria-hidden="true" />
                   {profile.location}
                 </li>
                 <li className="inline-flex items-center gap-2 text-white/60">
                   <Clock size={15} className="shrink-0 text-white/80" aria-hidden="true" />
                   {ui.contact.timezone}
                 </li>
               </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. {ui.contact.replyTime} · {ui.contact.timezone}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </footer>
  )
}

function BackToTop() {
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
      title={ui.scrollToTop}
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center border border-ink bg-blush text-ink shadow-[3px_3px_0_0_#141414] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  )
}

export function EditorialLayout() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]

  useEffect(() => {
    const theme = document.querySelector('meta[name="theme-color"]')
    theme?.setAttribute('content', '#FFE4E1')
  }, [])

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <a href="#main" className="skip-link">
        {ui.skipLink}
      </a>
      <EditorialHeader />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <EditorialFooter />
      <BackToTop />
    </div>
  )
}
