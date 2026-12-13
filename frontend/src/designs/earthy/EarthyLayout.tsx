import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ArrowUp, Clock, Mail, MapPin, Menu, Phone, Sparkles, Star, X } from 'lucide-react'
import { LanguageSwitcher } from '../../components/LanguageSwitcher'
import { ThemeSwitcher } from '../../components/ThemeSwitcher'
import { SocialLinks } from '../../components/SocialLinks'
import { useSite } from '../../lib/site'

function EarthyHeader() {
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

  const primary = [
    { label: ui.nav.about, to: '/#about' },
    { label: ui.nav.projects, to: '/projets' },
    { label: ui.bio.contact, to: '/#contact' },
  ]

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
      <div className="bg-orange-700 text-amber-50">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between gap-4 px-4 text-[10px] font-medium tracking-[0.04em] sm:px-6">
          <p className="truncate">
            {profile.location} <span className="text-lemon">✳</span> {ui.contactPage.availability}
          </p>
          <div className="hidden items-center gap-4 sm:flex">
            {profile.socials.github ? (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-lemon focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                GitHub
              </a>
            ) : null}
            {profile.socials.linkedin ? (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-lemon focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                LinkedIn
              </a>
            ) : null}
            {profile.socials.email ? (
              <a
                href={`mailto:${profile.socials.email}`}
                className="hover:text-lemon focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {profile.socials.email}
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b-2 border-stone-700 bg-amber-50/95 backdrop-blur supports-[backdrop-filter]:bg-amber-50/90">
        <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            to="/#home"
            aria-label={ui.nav.home}
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span className="relative flex h-11 w-11 -rotate-3 items-center justify-center rounded-xl border-2 border-stone-700 bg-orange-200 font-sans text-[13px] font-black tracking-[-0.02em] transition-transform group-hover:rotate-3">
              KLA
              <Star
                size={11}
                className="absolute -right-1.5 -top-1.5 fill-cream text-stone-800"
                aria-hidden="true"
              />
            </span>
            <span className="hidden leading-none sm:block">
              <span className="block font-sans text-[15px] font-extrabold tracking-[-0.02em]">Koffi Lévis</span>
              <span className="mt-1 block font-hand text-lg leading-none text-stone-800/65">portfolio</span>
            </span>
          </Link>

          <nav aria-label={ui.nav.mainAria} className="hidden items-center gap-6 md:flex">
            {primary.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="relative py-1.5 font-sans text-sm font-bold transition-colors hover:text-stone-800/60 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {item.label}
                <span className="absolute -bottom-0.5 left-0 h-1 w-0 rounded-full bg-orange-200 transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher variant="playful" />
            <ThemeSwitcher />
            <Link
              to="/#contact"
              className="hidden items-center gap-1.5 rounded-full border-2 border-stone-700 bg-orange-700 px-4 py-2 font-sans text-[13px] font-bold text-amber-50 transition-transform hover:-rotate-2 hover:bg-orange-200 hover:text-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 sm:inline-flex"
            >
              {ui.bio.contact}
              <Sparkles size={13} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="earthy-mobile-nav"
              aria-label={open ? ui.nav.close : ui.nav.menu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-stone-700 bg-amber-100/60 transition-colors hover:bg-orange-200 focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          id="earthy-mobile-nav"
          className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
            open ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
          aria-hidden={!open}
        >
          <button
            type="button"
            aria-label={ui.nav.close}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-orange-700/45 backdrop-blur-[2px]"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={ui.nav.mobileAria}
            className={`absolute right-0 top-0 flex h-full w-[86vw] max-w-sm flex-col border-l-2 border-stone-700 bg-amber-50 shadow-[-8px_0_0_0_#141414] transition-transform duration-300 ease-out ${
              open ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="flex items-center justify-between border-b-2 border-stone-700 px-5 py-4">
              <span className="font-sans text-sm font-extrabold tracking-[-0.02em]">
                {profile.name}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={ui.nav.close}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-stone-700 bg-amber-100/60 transition-colors hover:bg-orange-200 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label={ui.nav.mobileAria} className="flex-1 overflow-y-auto px-5 py-5">
              <ul className="grid gap-2">
                {allLinks.map((item, index) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="flex items-center justify-between rounded-xl border-2 border-stone-700 bg-amber-100/60 px-4 py-3 font-sans text-sm font-bold transition-transform hover:-translate-y-0.5 hover:bg-orange-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      {item.label}
                      <span className="font-hand text-base text-stone-800/40">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="border-t-2 border-stone-700 px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <SocialLinks variant="playful" iconSize={18} />
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-stone-700 bg-orange-200 px-4 py-2 font-sans text-sm font-bold"
                >
                  {ui.bio.contact}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </header>
    </>
  )
}

function EarthyFooter() {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
  const ui = content.ui[lang]
  const year = new Date().getFullYear()

  return (
    <footer className="border-t-2 border-stone-700 bg-amber-50">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.7fr_0.7fr]">
          <div>
            <p className="inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-stone-700 bg-orange-200 px-3 py-1 font-sans text-xs font-bold">
              <Star size={12} className="fill-ink" aria-hidden="true" />
              {lang === 'fr' ? 'On garde le contact' : 'Let’s keep in touch'}
            </p>
            <p className="mt-5 max-w-xl font-sans text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">
              {profile.name}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-800/65">{profile.title}</p>
            <div className="mt-5">
              <SocialLinks variant="playful" />
            </div>
          </div>

          <nav aria-label={ui.nav.navigation} className="font-sans text-sm">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-stone-800/45">
              {ui.nav.navigation}
            </h2>
            <ul className="mt-4 space-y-3">
              {profile.socials.email ? (
                <li>
                  <a
                    href={`mailto:${profile.socials.email}`}
                    className="inline-flex items-center gap-2 break-all font-semibold transition-colors hover:text-stone-800 hover:underline"
                  >
                    <Mail size={16} className="shrink-0" aria-hidden="true" />
                    {profile.socials.email}
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-stone-800 hover:underline"
                >
                  <Phone size={16} className="shrink-0" aria-hidden="true" />
                  {profile.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-stone-800/70">
                <MapPin size={16} className="shrink-0" aria-hidden="true" />
                {profile.location}
              </li>
              <li className="inline-flex items-center gap-2 text-stone-800/70">
                <Clock size={16} className="shrink-0" aria-hidden="true" />
                {ui.contact.timezone}
              </li>
            </ul>
          </nav>

          <div className="font-sans text-sm">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-stone-800/45">
              {ui.contact.details}
            </h2>
            <ul className="mt-4 space-y-2">
              {profile.socials.email ? (
                <li>
                  <a href={`mailto:${profile.socials.email}`} className="break-all hover:underline">
                    {profile.socials.email}
                  </a>
                </li>
              ) : null}
              <li>
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="hover:underline">
                  {profile.phone}
                </a>
              </li>
              <li>{profile.location}</li>
              <li>{ui.contact.timezone}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t-2 border-stone-700 pt-6 text-[11px] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name} <span className="text-stone-800/40">·</span> {ui.contact.replyTime}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <LanguageSwitcher variant="playful" />
          </div>
        </div>
      </div>
      <div className="border-t-2 border-stone-700 bg-orange-700 px-4 py-3 text-center font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-amber-50/70">
        {lang === 'fr'
          ? 'Fait à Niamey avec du code, des étoiles et du café'
          : 'Made in Niamey with code, stars and coffee'}
      </div>
    </footer>
  )
}

function EarthyBackToTop() {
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
      className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 -rotate-3 items-center justify-center rounded-full border-2 border-stone-700 bg-orange-200 text-stone-800 shadow-[3px_3px_0_0_#141414] transition-transform hover:rotate-3 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <ArrowUp size={19} aria-hidden="true" />
    </button>
  )
}

export function EarthyLayout() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]

  useEffect(() => {
    const theme = document.querySelector('meta[name="theme-color"]')
    theme?.setAttribute('content', '#FFFDF0')
  }, [])

  return (
    <div className="min-h-screen bg-amber-50 font-sans text-stone-800">
      <a href="#main" className="skip-link">
        {ui.skipLink}
      </a>
      <EarthyHeader />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <EarthyFooter />
      <EarthyBackToTop />
    </div>
  )
}
