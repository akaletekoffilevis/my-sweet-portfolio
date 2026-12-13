import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
  Download,
  ExternalLink,
  LoaderCircle,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Quote,
  Send,
  Sparkles,
  Star,
} from 'lucide-react'
import { CertThumb } from '../../components/CertThumb'
import { GithubIcon } from '../../components/BrandIcon'
import { CopyEmailButton } from '../../components/CopyEmailButton'
import { Icon } from '../../components/Icon'
import { Marquee } from '../../components/Marquee'
import { Reveal } from '../../components/Reveal'
import { SEO } from '../../components/SEO'
import { SocialLinks } from '../../components/SocialLinks'
import {
  SKILL_CATEGORIES,
  categoryLabel,
  certAlt,
  formatYears,
  getFeaturedProjects,
  phoneHref,
  portraitAlt,
  skillProgressLabel,
  whatsappHref,
  type SkillCategory,
} from '../../lib/content'
import { useContactForm } from '../../lib/useContactForm'
import { useSite } from '../../lib/site'
import type { UIStrings } from '../../types'

function Smiley({ className = '' }: { className?: string }) {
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

function Sticker({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-none border-2 border-fuchsia-900 bg-yellow-200 px-3 py-1 font-play text-[11px] font-bold ${className}`}
    >
      {children}
    </span>
  )
}

interface SectionHeadProps {
  eyebrow: string
  title: string
  description?: string
  action?: ReactNode
  light?: boolean
}

function SectionHead({ eyebrow, title, description, action, light = false }: SectionHeadProps) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="font-hand text-2xl leading-none text-coral-deep">{eyebrow}</p>
        <h2
          className={`mt-2 font-play text-[clamp(2.3rem,5.5vw,4.8rem)] font-extrabold leading-[0.88] tracking-[-0.055em] ${
            light ? 'text-white' : 'text-fuchsia-950'
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p className={`mt-4 max-w-xl text-sm leading-relaxed ${light ? 'text-white/65' : 'text-fuchsia-950/65'}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

function RetroHero() {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
  const ui = content.ui[lang]
  const reduce = useReducedMotion() ?? false
  const copy =
    lang === 'fr'
      ? {
          hello: 'Salut, moi c’est Koffi',
          line1: 'Je conçois des',
          line2: 'sites qui',
          line3: 'travaillent.',
          note: 'et qui donnent le sourire',
          ctaCv: ui.home.ctaCv,
        }
      : {
          hello: 'Hi, I’m Koffi',
          line1: 'I design',
          line2: 'websites that',
          line3: 'get to work.',
          note: 'and make people smile',
          ctaCv: ui.home.ctaCv,
        }

  const stats = [
    { value: content.projects[lang].length, label: lang === 'fr' ? 'projets' : 'projects' },
    { value: content.services[lang].length, label: lang === 'fr' ? 'services' : 'services' },
    { value: content.skills[lang].length, label: lang === 'fr' ? 'compétences' : 'skills' },
    { value: content.certifications[lang].length, label: lang === 'fr' ? 'certifications' : 'certifications' },
  ]

  return (
    <section id="home" className="relative overflow-hidden border-b-2 border-fuchsia-900 bg-fuchsia-100">
      <div className="play-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1280px] px-4 pb-10 pt-10 sm:px-6 md:pb-16 md:pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex -rotate-2 items-center gap-2 rounded-none border-2 border-fuchsia-900 bg-cyan-300 px-4 py-1.5 font-hand text-xl">
              {copy.hello}
              <Sparkles size={16} aria-hidden="true" />
            </span>

            <h1
              aria-label={[copy.line1, copy.line2, copy.line3, copy.note].join(' ')}
              className="mt-6 font-play text-[clamp(3rem,8.4vw,7rem)] font-black leading-[0.86] tracking-[-0.065em]"
            >
              <span className="block">{copy.line1}</span>
              <span className="relative block w-fit">
                <span className="relative z-10">{copy.line2}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-0 h-[38%] -rotate-1 bg-cyan-300"
                />
              </span>
              <span className="block">
                {copy.line3}
                <span className="ml-3 inline-block align-top font-hand text-[clamp(1.2rem,2.4vw,2rem)] font-semibold tracking-normal text-coral-deep">
                  {copy.note}
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-fuchsia-950/70 md:text-base">
              {ui.bio.tagline.replace('{stack}', 'C#, .NET & Flutter')}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/#projects"
                className="inline-flex items-center gap-2 rounded-none border-2 border-fuchsia-900 bg-fuchsia-600 px-5 py-3 font-play text-[13px] font-bold text-yellow-100 transition-transform hover:-translate-y-0.5 hover:bg-cyan-300 hover:text-fuchsia-950 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {ui.home.ctaProjects}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-none border-2 border-fuchsia-900 bg-yellow-200 px-5 py-3 font-play text-[13px] font-bold transition-transform hover:-translate-y-0.5 hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {ui.home.ctaContact}
                <Star size={14} className="fill-lemon" aria-hidden="true" />
              </Link>
              <a
                href={profile.cvUrl || "/cv_koffi_levis_akalete.pdf"}
                download
                className="inline-flex items-center gap-1.5 px-2 py-3 font-play text-[13px] font-bold underline decoration-2 underline-offset-4 hover:text-coral-deep"
              >
                <Download size={15} aria-hidden="true" />
                {copy.ctaCv}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <Sticker className="bg-mint">
                <span className="h-1.5 w-1.5 rounded-none bg-fuchsia-600" aria-hidden="true" />
                {ui.bio.available}
              </Sticker>
              <Sticker className="bg-yellow-200">10000 CODEURS</Sticker>
              <Sticker className="bg-yellow-200">{ui.contact.timezone}</Sticker>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={reduce ? false : { opacity: 0, scale: 0.96, rotate: 4 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative mx-auto max-w-[420px]">
              <Star
                size={28}
                className="absolute -left-4 -top-5 z-20 rotate-12 fill-coral text-fuchsia-950"
                aria-hidden="true"
              />
              <Star
                size={20}
                className="absolute -right-2 top-12 z-20 -rotate-12 fill-lemon text-fuchsia-950"
                aria-hidden="true"
              />
              <Sparkles
                size={26}
                className="absolute -bottom-4 right-8 z-20 text-fuchsia-950"
                aria-hidden="true"
              />

              <div className="relative aspect-square rotate-2 rounded-[38px] border-2 border-fuchsia-900 bg-sky p-5 shadow-[7px_7px_0_0_#141414]">
                <Smiley className="h-full w-full" />
                <div className="absolute -left-4 bottom-6 w-36 -rotate-6 rounded-none border-2 border-fuchsia-900 bg-yellow-200 p-2 shadow-[3px_3px_0_0_#141414]">
                  <img
                    src={profile.avatarUrl}
                    alt={portraitAlt(ui, profile)}
                    className="aspect-square w-full rounded-lg border border-fuchsia-900/20 object-cover"
                    width="320"
                    height="320"
                    fetchPriority="high"
                  />
                  <p className="mt-1 text-center font-hand text-xl leading-none">Koffi</p>
                </div>
                <span className="absolute -right-3 -top-3 rotate-6 rounded-none border-2 border-fuchsia-900 bg-cyan-300 px-3 py-1 font-play text-[11px] font-bold">
                  Niamey ✳
                </span>
              </div>

              <p className="mt-5 text-center font-hand text-xl text-fuchsia-950/65" aria-hidden="true">
                {lang === 'fr' ? 'du code qui a du caractère' : 'code with character'}
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`rounded-2xl border-2 border-fuchsia-900 px-4 py-3 shadow-[3px_3px_0_0_#141414] ${
                index % 2 === 0 ? 'bg-yellow-200' : 'bg-cyan-300'
              }`}
            >
              <p className="font-play text-[clamp(1.7rem,3vw,2.6rem)] font-black leading-none tracking-[-0.05em]">
                {stat.value}
              </p>
              <p className="mt-1 font-play text-[10px] font-bold uppercase tracking-[0.14em] text-fuchsia-950/55">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <Marquee
        items={content.skills[lang].slice(0, 10).map((skill) => skill.name)}
        label={lang === 'fr' ? 'Technologies utilisées' : 'Technologies used'}
        className="border-t-2 border-fuchsia-900 bg-fuchsia-600 py-3 text-yellow-100"
      />
    </section>
  )
}

function RetroAbout() {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
  const ui = content.ui[lang]
  const about = ui.about
  const timeline = content.timeline[lang]
  const softSkills = content.softSkills[lang]
  const education = profile.metrics[1]

  return (
    <section id="about" className="border-b-2 border-fuchsia-900 bg-fuchsia-100">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-24">
        <SectionHead
          eyebrow={lang === 'fr' ? 'un peu de moi' : 'a bit about me'}
          title={about.heroTitle}
          description={`${about.bioLead} ${profile.bio}`}
          action={
            <div className="flex rotate-2 flex-col gap-2">
              <Sticker className="bg-sky">
                <MapPin size={12} aria-hidden="true" />
                Niamey, Niger
              </Sticker>
              <Sticker className="bg-cyan-300">
                <Star size={12} className="fill-ink" aria-hidden="true" />
                10000 CODEURS
              </Sticker>
            </div>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="flex items-center gap-2 font-play text-xl font-extrabold tracking-[-0.02em]">
              <Star size={18} className="fill-coral" aria-hidden="true" />
              {about.timelineTitle}
              <span className="font-hand text-lg font-medium text-fuchsia-950/50">— {about.timelineMeta}</span>
            </h3>

            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {timeline.map((item, index) => (
                <li
                  key={`${item.period}-${item.title}`}
                  className={`relative rounded-2xl border-2 border-fuchsia-900 p-5 shadow-[3px_3px_0_0_#141414] ${
                    index % 3 === 0 ? 'bg-yellow-200' : index % 3 === 1 ? 'bg-sky/60' : 'bg-cyan-300/45'
                  }`}
                  style={{ transform: `rotate(${index % 2 === 0 ? '-0.6deg' : '0.6deg'})` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-none border border-fuchsia-900 bg-fuchsia-100 px-2 py-0.5 font-play text-[9px] font-bold uppercase tracking-[0.1em]">
                      {item.period}
                    </span>
                    {item.current ? (
                      <span className="font-hand text-base text-coral-deep">{about.present}</span>
                    ) : null}
                  </div>
                  <h4 className="mt-3 font-play text-base font-extrabold leading-snug tracking-[-0.02em]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-fuchsia-950/65">{item.desc}</p>
                  <ul className="mt-3 flex flex-wrap gap-1">
                    {item.tags.slice(0, 4).map((tag) => (
                      <li key={tag} className="rounded-none bg-yellow-200/70 px-2 py-0.5 text-[9px] font-medium">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            {education ? (
              <div className="mb-4 -rotate-1 rounded-2xl border-2 border-fuchsia-900 bg-mint p-5 shadow-[3px_3px_0_0_#141414]">
                <p className="font-play text-[10px] font-bold uppercase tracking-[0.16em] text-fuchsia-950/55">
                  {education.label}
                </p>
                <p className="mt-1 font-play text-2xl font-black tracking-[-0.04em]">{education.value}</p>
                <p className="mt-1 text-[12px] text-fuchsia-950/65">{education.desc}</p>
              </div>
            ) : null}

            <h3 className="flex items-center gap-2 font-play text-xl font-extrabold tracking-[-0.02em]">
              <Sparkles size={18} className="text-coral-deep" aria-hidden="true" />
              {about.softTitle}
            </h3>
            <p className="mt-1 font-hand text-lg text-fuchsia-950/55">{about.softMeta}</p>

            <ul className="mt-4 grid gap-3">
              {softSkills.map((skill, index) => (
                <li
                  key={skill.title}
                  className="flex gap-3 rounded-2xl border-2 border-fuchsia-900 bg-yellow-200 p-4 shadow-[2px_2px_0_0_#141414]"
                  style={{ transform: `rotate(${index % 2 === 0 ? '0.4deg' : '-0.4deg'})` }}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border-2 border-fuchsia-900 bg-cyan-300">
                    <Icon name={skill.icon} size={16} />
                  </span>
                  <div>
                    <h4 className="font-play text-sm font-bold">{skill.title}</h4>
                    <p className="mt-1 text-[11px] leading-relaxed text-fuchsia-950/60">{skill.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            {profile.certUrl ? (
              <a
                href={profile.certUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-2 font-play text-xs font-bold underline decoration-2 underline-offset-4 hover:text-coral-deep"
              >
                {lang === 'fr' ? 'Certificat Microsoft C#' : 'Microsoft C# certificate'}
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

function RetroServices() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const services = content.services[lang]
  const featured = services.slice(0, 6)
  const rest = services.slice(6)
  const colors = ['bg-yellow-200', 'bg-sky', 'bg-cyan-300', 'bg-lilac', 'bg-yellow-200', 'bg-mint']
  const spans = [
    'md:col-span-4',
    'md:col-span-2',
    'md:col-span-2',
    'md:col-span-2',
    'md:col-span-2',
    'md:col-span-3',
    'md:col-span-3',
  ]

  return (
    <section id="services" className="border-b-2 border-fuchsia-900 bg-sky/45">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-24">
        <SectionHead
          eyebrow={lang === 'fr' ? 'ce que je peux faire' : 'what I can do'}
          title={ui.servicesPage.methodTitle.replace('Ma méthode de travail', 'Services').replace('How I work', 'Services')}
          description={ui.servicesPage.lead}
          action={
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-none border-2 border-fuchsia-900 bg-yellow-200 px-5 py-3 font-play text-[13px] font-bold transition-transform hover:-rotate-2 hover:bg-cyan-300"
            >
              {ui.servicesPage.ctaBtn}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid gap-4 md:grid-cols-6">
          {featured.map((service, index) => (
            <Reveal
              key={service.title}
              delay={(index % 3) * 0.05}
              className={`${spans[index]} h-full`}
            >
              <article
                className={`flex h-full flex-col justify-between rounded-[26px] border-2 border-fuchsia-900 p-5 shadow-[4px_4px_0_0_#141414] ${colors[index]} ${
                  index === 0 ? 'md:p-7' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-none border-2 border-fuchsia-900 ${
                        index === 0 ? 'bg-cyan-300' : 'bg-fuchsia-100'
                      }`}
                    >
                      <Icon name={service.icon} size={19} />
                    </span>
                    <span className="font-hand text-xl leading-none text-fuchsia-950/45">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3
                    className={`mt-4 font-play font-black leading-tight tracking-[-0.03em] ${
                      index === 0 ? 'text-2xl md:text-3xl' : 'text-lg'
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p className={`mt-2 leading-relaxed text-fuchsia-950/65 ${index === 0 ? 'text-sm' : 'text-[12px]'}`}>
                    {service.desc}
                  </p>
                </div>
                <p className="mt-4 inline-flex w-fit rounded-none border border-fuchsia-900/30 bg-yellow-200/60 px-2.5 py-1 font-play text-[9px] font-bold uppercase tracking-[0.1em]">
                  {service.tech}
                </p>
              </article>
            </Reveal>
          ))}

          <Reveal className="md:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-[26px] border-2 border-fuchsia-900 bg-fuchsia-600 p-5 text-yellow-100 shadow-[4px_4px_0_0_#B3E5FC]">
              <div className="flex items-center justify-between">
                <span className="font-hand text-2xl text-lemon">{lang === 'fr' ? 'en chiffres' : 'in numbers'}</span>
                <Sparkles size={20} className="text-lemon" aria-hidden="true" />
              </div>
              <dl className="mt-4 space-y-2">
                <div className="flex items-end justify-between border-b border-white/15 pb-2">
                  <dt className="text-[10px] uppercase tracking-[0.12em] text-yellow-100/60">
                    {lang === 'fr' ? 'projets' : 'projects'}
                  </dt>
                  <dd className="font-play text-2xl font-black leading-none">{content.projects[lang].length}</dd>
                </div>
                <div className="flex items-end justify-between border-b border-white/15 pb-2">
                  <dt className="text-[10px] uppercase tracking-[0.12em] text-yellow-100/60">
                    {lang === 'fr' ? 'services' : 'services'}
                  </dt>
                  <dd className="font-play text-2xl font-black leading-none">{services.length}</dd>
                </div>
                <div className="flex items-end justify-between">
                  <dt className="text-[10px] uppercase tracking-[0.12em] text-yellow-100/60">
                    {lang === 'fr' ? 'certifications' : 'certifications'}
                  </dt>
                  <dd className="font-play text-2xl font-black leading-none">{content.certifications[lang].length}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="mt-10">
          <h3 className="flex items-center gap-2 font-play text-lg font-extrabold">
            <Star size={16} className="fill-lemon" aria-hidden="true" />
            {lang === 'fr' ? 'Et aussi…' : 'And also…'}
            <span className="font-hand text-lg font-medium text-fuchsia-950/50">({rest.length})</span>
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {rest.map((service, index) => (
              <article
                key={service.title}
                className="flex items-start gap-3 rounded-2xl border-2 border-fuchsia-900 bg-yellow-200/85 p-4 transition-transform hover:-translate-y-0.5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-fuchsia-900/25 bg-fuchsia-100">
                  <Icon name={service.icon} size={15} />
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h4 className="font-play text-sm font-bold">{service.title}</h4>
                    <span className="font-play text-[9px] font-bold uppercase tracking-[0.1em] text-fuchsia-950/40">
                      {service.tech}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-fuchsia-950/60">{service.desc}</p>
                  <span className="sr-only">{String(index + 7).padStart(2, '0')}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function RetroProjects() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const projects = getFeaturedProjects(content.projects[lang])
  const colors = ['bg-yellow-200', 'bg-sky/70', 'bg-cyan-300/60', 'bg-lilac/70']

  return (
    <section id="projects" className="border-b-2 border-fuchsia-900 bg-fuchsia-100">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-24">
        <SectionHead
          eyebrow={lang === 'fr' ? 'quelques réalisations' : 'selected work'}
          title={ui.home.featuredTitle}
          description={ui.home.featuredMeta}
          action={
            <Link
              to="/projets"
              className="inline-flex items-center gap-2 rounded-none border-2 border-fuchsia-900 bg-fuchsia-600 px-5 py-3 font-play text-[13px] font-bold text-yellow-100 transition-transform hover:-rotate-2 hover:bg-cyan-300 hover:text-fuchsia-950"
            >
              {ui.home.featuredAll} ({content.projects[lang].length})
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const live = project.liveUrl ?? project.demoUrl
            return (
              <Reveal key={project.id} delay={(index % 2) * 0.05}>
                <article
                  className={`flex h-full flex-col justify-between rounded-[28px] border-2 border-fuchsia-900 p-5 shadow-[5px_5px_0_0_#141414] transition-transform duration-300 hover:-translate-y-1 md:p-6 ${colors[index % colors.length]}`}
                  style={{ transform: `rotate(${index % 2 === 0 ? '-0.7deg' : '0.7deg'})` }}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-none border border-fuchsia-900 bg-fuchsia-100 px-2.5 py-0.5 font-play text-[9px] font-bold uppercase tracking-[0.1em]">
                        {categoryLabel(ui, project.category)}
                      </span>
                      <span className="font-hand text-lg text-fuchsia-950/50">{project.period}</span>
                    </div>
                    <h3 className="mt-4 font-play text-[clamp(1.4rem,2.5vw,2rem)] font-black leading-[0.95] tracking-[-0.04em]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-[12px] leading-relaxed text-fuchsia-950/65">
                      {project.description}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <li
                          key={tech}
                          className="rounded-none border border-fuchsia-900/20 bg-yellow-200/65 px-2 py-0.5 text-[9px] font-semibold"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-fuchsia-900/20 pt-3">
                    <div className="flex items-center gap-3 text-[10px] font-bold">
                      {live ? (
                        <a
                          href={live}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <ExternalLink size={11} aria-hidden="true" />
                          {ui.projects.live}
                        </a>
                      ) : null}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <GithubIcon size={11} />
                          {ui.projects.source}
                        </a>
                      ) : null}
                    </div>
                    <Link
                      to={`/projets#${project.id}`}
                      aria-label={ui.projects.openAria.replace('{title}', project.title)}
                      className="inline-flex items-center gap-1 font-play text-[11px] font-bold hover:underline"
                    >
                      {ui.projects.detail}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function SkillCard({
  name,
  level,
  years,
  icon,
  category,
  lang,
  ui,
  index,
}: {
  name: string
  level: number
  years: number
  icon: string
  category: SkillCategory
  lang: 'fr' | 'en'
  ui: UIStrings
  index: number
}) {
  const reduce = useReducedMotion() ?? false
  return (
    <li className="rounded-2xl border-2 border-fuchsia-900 bg-yellow-200 p-4 shadow-[3px_3px_0_0_#141414]">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-none border-2 border-fuchsia-900 ${
            index % 3 === 0 ? 'bg-sky' : index % 3 === 1 ? 'bg-cyan-300' : 'bg-mint'
          }`}
        >
          <Icon name={icon} size={16} />
        </span>
        <span className="font-hand text-base text-fuchsia-950/45">{ui.skills.catLabels[category]}</span>
      </div>
      <h3 className="mt-3 font-play text-sm font-extrabold leading-tight">{name}</h3>
      <div className="mt-2 flex items-center justify-between text-[9px] font-semibold text-fuchsia-950/50">
        <span>
          {formatYears(years, lang)} {ui.skills.years}
        </span>
        <span>{level}%</span>
      </div>
      <div
        role="progressbar"
        aria-label={skillProgressLabel(ui, {
          name,
          level,
          experienceYears: years,
          icon,
          category,
          description: '',
        })}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={level}
        className="mt-1.5 h-2 overflow-hidden rounded-none border border-fuchsia-900 bg-fuchsia-100"
      >
        <motion.div
          className="h-full bg-fuchsia-600"
          initial={reduce ? false : { width: 0 }}
          whileInView={reduce ? undefined : { width: `${level}%` }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={reduce ? { width: `${level}%` } : undefined}
        />
      </div>
    </li>
  )
}

function RetroSkills() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const skills = content.skills[lang]
  const [filter, setFilter] = useState<'all' | SkillCategory>('all')
  const filtered = filter === 'all' ? skills : skills.filter((skill) => skill.category === filter)

  return (
    <section id="skills" className="border-b-2 border-fuchsia-900 bg-yellow-200">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-24">
        <SectionHead
          eyebrow={lang === 'fr' ? 'ma boîte à outils' : 'my toolbox'}
          title={ui.nav.skills}
          description={ui.skills.meta.replace('{n}', String(skills.length))}
          action={
            <div
              role="group"
              aria-label={ui.skills.filterAria}
              className="flex max-w-md flex-wrap gap-2"
            >
              <button
                type="button"
                onClick={() => setFilter('all')}
                aria-pressed={filter === 'all'}
                className={`rounded-none border-2 border-fuchsia-900 px-3 py-1.5 font-play text-[11px] font-bold transition-colors ${
                  filter === 'all' ? 'bg-fuchsia-600 text-yellow-100' : 'bg-fuchsia-100 hover:bg-cyan-300'
                }`}
              >
                {ui.skills.all}
              </button>
              {SKILL_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={filter === category}
                  className={`rounded-none border-2 border-fuchsia-900 px-3 py-1.5 font-play text-[11px] font-bold transition-colors ${
                    filter === category ? 'bg-fuchsia-600 text-yellow-100' : 'bg-fuchsia-100 hover:bg-cyan-300'
                  }`}
                >
                  {ui.skills[category]}
                </button>
              ))}
            </div>
          }
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((skill, index) => (
            <SkillCard
              key={skill.name}
              name={skill.name}
              level={skill.level}
              years={skill.experienceYears}
              icon={skill.icon}
              category={skill.category}
              lang={lang}
              ui={ui}
              index={index}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

function RetroCertifications() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const certs = content.certifications[lang]

  return (
    <section id="certifications" className="border-b-2 border-fuchsia-900 bg-sky/55">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-24">
        <SectionHead
          eyebrow={lang === 'fr' ? 'preuves à l’appui' : 'receipts included'}
          title={ui.nav.certifications}
          description={ui.certs.meta}
          action={
            <Sticker className="bg-yellow-200">
              <Star size={12} className="fill-lemon" aria-hidden="true" />
              {certs.length} {lang === 'fr' ? 'certificats' : 'certificates'}
            </Sticker>
          }
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certs.map((cert, index) => {
            const href = cert.url ?? cert.file
            const external = href.startsWith('http')
            return (
              <Reveal key={cert.id} delay={(index % 4) * 0.04}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={ui.certs.openCertAria.replace('{title}', cert.title)}
                  className="group block h-full rounded-sm border-2 border-fuchsia-900 bg-yellow-200 p-2.5 pb-4 shadow-[4px_4px_0_0_#141414] transition-transform hover:!rotate-0 hover:-translate-y-1"
                  style={{ transform: `rotate(${index % 2 === 0 ? '-1.4deg' : '1.4deg'})` }}
                >
                  <CertThumb
                    cert={cert}
                    alt={certAlt(ui, cert)}
                    unavailableLabel={ui.certs.previewUnavailable}
                    className="aspect-[4/3] w-full border border-fuchsia-900/20"
                  />
                  <div className="px-1 pt-3">
                    <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-coral-deep">
                      {cert.issuer}
                    </p>
                    <h3 className="mt-1 font-play text-[13px] font-bold leading-snug">{cert.title}</h3>
                    <div className="mt-2 flex items-center justify-between text-[9px] text-fuchsia-950/50">
                      <span>{cert.date}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-fuchsia-950/70 group-hover:text-coral-deep">
                        {cert.kind === 'pdf' ? 'PDF' : ui.certs.verify}
                        {external ? (
                          <ExternalLink size={10} aria-hidden="true" />
                        ) : (
                          <ArrowUpRight size={10} aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function RetroMethod() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const method = content.method[lang]
  const notes = ['bg-cyan-300', 'bg-yellow-200', 'bg-sky', 'bg-mint', 'bg-lilac', 'bg-sand']

  return (
    <section id="method" className="border-b-2 border-fuchsia-900 bg-fuchsia-100">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-24">
        <SectionHead
          eyebrow={lang === 'fr' ? 'comment on travaille' : 'how we work'}
          title={ui.servicesPage.methodTitle}
          description={ui.servicesPage.methodMeta}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {method.map((step, index) => (
            <Reveal key={step.step} delay={(index % 3) * 0.05}>
              <article
                className={`flex h-full flex-col rounded-md border-2 border-fuchsia-900 p-5 shadow-[4px_4px_0_0_#141414] ${notes[index % notes.length]}`}
                style={{ transform: `rotate(${index % 2 === 0 ? '-1deg' : '1deg'})` }}
              >
                <div className="flex items-center justify-between">
                  <p className="font-hand text-4xl font-bold leading-none text-coral-deep">{step.step}</p>
                  <Star size={16} className="fill-ink/20 text-fuchsia-950/30" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-play text-lg font-extrabold leading-tight">{step.title}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-fuchsia-950/65">{step.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function RetroTestimonials() {
  const { content, lang } = useSite()
  const items = content.testimonials[lang]
  const ui = content.ui[lang]
  const copy =
    lang === 'fr'
      ? {
          eyebrow: 'ce qu’on en dit',
          title: 'Témoignages',
          empty: 'Pas encore de témoignage publié. Les retours de collaboration arriveront ici — sans citation inventée.',
          zero: 'témoignage pour l’instant',
          cta: 'Partager un retour',
        }
      : {
          eyebrow: 'what people say',
          title: 'Testimonials',
          empty: 'No testimonial published yet. Collaboration feedback will land here — no invented quotes.',
          zero: 'testimonial so far',
          cta: 'Share feedback',
        }

  return (
    <section id="testimonials" className="border-b-2 border-fuchsia-900 bg-yellow-200">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-24">
        <SectionHead
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={items.length > 0 ? undefined : copy.empty}
        />

        {items.length > 0 ? (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {items.map((item, index) => (
              <blockquote
                key={item.id ?? `${item.name ?? 'quote'}-${index}`}
                className={`rounded-2xl border-2 border-fuchsia-900 p-5 shadow-[3px_3px_0_0_#141414] ${
                  index % 3 === 0 ? 'bg-cyan-300/50' : index % 3 === 1 ? 'bg-sky/60' : 'bg-yellow-200'
                }`}
              >
                <Quote size={20} className="text-coral-deep" aria-hidden="true" />
                <p className="mt-3 text-sm leading-relaxed">{item.text}</p>
                <footer className="mt-4 font-play text-xs font-bold">
                  {item.name}
                  {item.role ? ` — ${item.role}` : ''}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            <div className="rounded-2xl border-2 border-dashed border-fuchsia-900/50 bg-fuchsia-100 p-6 md:col-span-2">
              <Quote size={26} className="text-fuchsia-950/30" aria-hidden="true" />
              <p className="mt-3 font-play text-xl font-extrabold leading-snug tracking-[-0.02em]">
                {ui.home.ctaBandTitle}
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-fuchsia-950/60">{copy.empty}</p>
              <Link
                to="/#contact"
                className="mt-4 inline-flex items-center gap-1.5 rounded-none border-2 border-fuchsia-900 bg-cyan-300 px-4 py-2 font-play text-xs font-bold hover:bg-yellow-200"
              >
                {copy.cta}
                <ArrowUpRight size={12} aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border-2 border-fuchsia-900 bg-sky p-5 shadow-[3px_3px_0_0_#141414]">
              <span className="font-hand text-4xl text-fuchsia-950/50">0</span>
              <p className="font-play text-xs font-bold uppercase tracking-[0.08em] text-fuchsia-950/60">{copy.zero}</p>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border-2 border-fuchsia-900 bg-cyan-300 p-5 shadow-[3px_3px_0_0_#141414]">
              <Star size={24} className="fill-ink" aria-hidden="true" />
              <p className="font-play text-xs font-bold uppercase tracking-[0.08em] text-fuchsia-950/60">
                {lang === 'fr' ? 'la place est libre' : 'the spot is open'}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function RetroContact() {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
  const ui = content.ui[lang]
  const t = ui.contact
  const { values, errors, status, serverError, setField, reset, submit } = useContactForm()

  return (
    <section id="contact" className="border-b-2 border-fuchsia-900 bg-fuchsia-100">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-24">
        <div className="relative overflow-hidden rounded-[32px] border-2 border-fuchsia-900 bg-fuchsia-600 p-5 text-yellow-100 shadow-[7px_7px_0_0_#FFE66D] sm:p-8 md:p-10">
          <Star
            size={34}
            className="absolute -right-2 top-6 rotate-12 fill-lemon text-fuchsia-950"
            aria-hidden="true"
          />
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="inline-flex -rotate-2 items-center gap-2 rounded-none border-2 border-cream bg-cyan-300 px-3 py-1 font-play text-[11px] font-bold text-fuchsia-950">
                <Sparkles size={13} aria-hidden="true" />
                {ui.contactPage.availability}
              </p>
              <h2 className="mt-5 font-play text-[clamp(2.2rem,5vw,4rem)] font-black leading-[0.88] tracking-[-0.055em]">
                {ui.home.ctaBandTitle}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-yellow-100/65">{ui.home.ctaBandDesc}</p>

              <ul className="mt-7 space-y-3 text-sm">
                {profile.socials.email ? (
                  <li className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-none border border-cream/25">
                      <Mail size={15} aria-hidden="true" />
                    </span>
                    <a href={`mailto:${profile.socials.email}`} className="break-all hover:text-lemon">
                      {profile.socials.email}
                    </a>
                  </li>
                ) : null}
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-none border border-cream/25">
                    <Phone size={15} aria-hidden="true" />
                  </span>
                  <a href={phoneHref(profile.phone)} className="hover:text-lemon">
                    {profile.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-none border border-cream/25">
                    <MapPin size={15} aria-hidden="true" />
                  </span>
                  <span>{profile.location}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-none border border-cream/25">
                    <MessageSquare size={15} aria-hidden="true" />
                  </span>
                  <a
                    href={whatsappHref(profile.phone, t.whatsappMsg)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:text-lemon"
                  >
                    WhatsApp — {t.replyTime}
                  </a>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <SocialLinks variant="playful" />
                <CopyEmailButton variant="playful" />
                <a
                  href={profile.cvUrl || "/cv_koffi_levis_akalete.pdf"}
                  download
                  className="inline-flex items-center gap-1.5 rounded-none border-2 border-cream px-4 py-2 font-play text-xs font-bold hover:bg-fuchsia-100 hover:text-fuchsia-950"
                >
                  <Download size={13} aria-hidden="true" />
                  {t.download}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[26px] border-2 border-fuchsia-900 bg-fuchsia-100 p-5 text-fuchsia-950 sm:p-6">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-fuchsia-900 pb-4">
                  <div>
                    <p className="font-hand text-xl text-coral-deep">{t.form}</p>
                    <h3 className="font-play text-2xl font-black tracking-[-0.03em]">{t.formTitle}</h3>
                  </div>
                  <p className="text-[10px] text-fuchsia-950/45">{t.formHint}</p>
                </div>

                {status === 'success' ? (
                  <div role="status" className="py-10 text-center">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-none border-2 border-fuchsia-900 bg-mint">
                      <CheckCircle2 size={26} aria-hidden="true" />
                    </span>
                    <h4 className="mt-4 font-play text-2xl font-black tracking-[-0.03em]">{t.successTitle}</h4>
                    <p className="mt-1 text-sm text-fuchsia-950/60">{t.successSub}</p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-5 inline-flex items-center gap-2 rounded-none border-2 border-fuchsia-900 bg-cyan-300 px-5 py-2.5 font-play text-xs font-bold"
                    >
                      {t.send}
                      <Send size={13} aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit} noValidate className="mt-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="retro-name" className="font-play text-[11px] font-bold">
                          {t.name} <span className="text-coral-deep">*</span>
                        </label>
                        <input
                          id="retro-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={values.name}
                          onChange={(event) => setField('name', event.target.value)}
                          placeholder={t.yourName}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'retro-name-error' : undefined}
                          className="mt-1 w-full rounded-none border-2 border-fuchsia-900 bg-yellow-200 px-3 py-2.5 text-sm outline-none placeholder:text-fuchsia-950/30 focus:border-coral-deep"
                        />
                        {errors.name ? (
                          <p id="retro-name-error" role="alert" className="mt-1 text-[11px] font-semibold text-coral-deep">
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label htmlFor="retro-email" className="font-play text-[11px] font-bold">
                          {t.email} <span className="text-coral-deep">*</span>
                        </label>
                        <input
                          id="retro-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={(event) => setField('email', event.target.value)}
                          placeholder={t.yourEmail}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'retro-email-error' : undefined}
                          className="mt-1 w-full rounded-none border-2 border-fuchsia-900 bg-yellow-200 px-3 py-2.5 text-sm outline-none placeholder:text-fuchsia-950/30 focus:border-coral-deep"
                        />
                        {errors.email ? (
                          <p id="retro-email-error" role="alert" className="mt-1 text-[11px] font-semibold text-coral-deep">
                            {errors.email}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label htmlFor="retro-whatsapp" className="font-play text-[11px] font-bold">
                          {t.whatsapp} <span className="font-normal text-fuchsia-950/40">{t.optional}</span>
                        </label>
                        <input
                          id="retro-whatsapp"
                          name="whatsapp"
                          type="tel"
                          autoComplete="tel"
                          value={values.whatsapp}
                          onChange={(event) => setField('whatsapp', event.target.value)}
                          placeholder={t.yourWhatsapp}
                          className="mt-1 w-full rounded-none border-2 border-fuchsia-900 bg-yellow-200 px-3 py-2.5 text-sm outline-none placeholder:text-fuchsia-950/30 focus:border-coral-deep"
                        />
                      </div>

                      <div>
                        <label htmlFor="retro-subject" className="font-play text-[11px] font-bold">
                          {t.subject}
                        </label>
                        <select
                          id="retro-subject"
                          name="subject"
                          value={values.subject}
                          onChange={(event) => setField('subject', event.target.value)}
                          className="mt-1 w-full rounded-none border-2 border-fuchsia-900 bg-yellow-200 px-3 py-2.5 text-sm outline-none focus:border-coral-deep"
                        >
                          <option value="">{t.chooseSubject}</option>
                          {t.subjects.map((subject) => (
                            <option key={subject} value={subject}>
                              {subject}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-baseline justify-between">
                        <label htmlFor="retro-message" className="font-play text-[11px] font-bold">
                          {t.message} <span className="text-coral-deep">*</span>
                        </label>
                        <span className="text-[10px] text-fuchsia-950/35">{t.messageMax}</span>
                      </div>
                      <textarea
                        id="retro-message"
                        name="message"
                        rows={4}
                        maxLength={600}
                        value={values.message}
                        onChange={(event) => setField('message', event.target.value)}
                        placeholder={t.yourMessage}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'retro-message-error' : undefined}
                        className="mt-1 w-full resize-y rounded-none border-2 border-fuchsia-900 bg-yellow-200 px-3 py-2.5 text-sm outline-none placeholder:text-fuchsia-950/30 focus:border-coral-deep"
                      />
                      {errors.message ? (
                        <p id="retro-message-error" role="alert" className="mt-1 text-[11px] font-semibold text-coral-deep">
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="retro-hp">{t.honeypotLabel}</label>
                      <input
                        id="retro-hp"
                        name="_hp"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values._hp}
                        onChange={(event) => setField('_hp', event.target.value)}
                      />
                    </div>

                    {status === 'error' ? (
                      <div
                        role="alert"
                        className="mt-4 flex items-start gap-2 rounded-none border-2 border-coral-deep bg-blush p-3 text-[11px] text-coral-deep"
                      >
                        <CircleAlert size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <p className="font-bold">{serverError}</p>
                          <p className="text-fuchsia-950/60">{t.errorSub}</p>
                        </div>
                      </div>
                    ) : null}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={`mailto:${profile.socials.email}`}
                        className="text-[10px] text-fuchsia-950/45 underline underline-offset-2 hover:text-fuchsia-950"
                      >
                        {profile.socials.email}
                      </a>
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="inline-flex items-center gap-2 rounded-none border-2 border-fuchsia-900 bg-cyan-300 px-5 py-3 font-play text-xs font-bold transition-transform hover:-translate-y-0.5 hover:bg-fuchsia-600 hover:text-yellow-100 disabled:cursor-wait disabled:opacity-60"
                      >
                        {status === 'sending' ? (
                          <>
                            <LoaderCircle size={14} className="animate-spin" aria-hidden="true" />
                            {t.sending}
                          </>
                        ) : (
                          <>
                            {t.send}
                            <Send size={14} aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function RetroHome() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]

  return (
    <>
      <SEO title={ui.home.seoTitle} description={ui.home.seoDesc} person />
      <RetroHero />
      <RetroAbout />
      <RetroServices />
      <RetroProjects />
      <RetroSkills />
      <RetroCertifications />
      <RetroMethod />
      <RetroTestimonials />
      <RetroContact />
    </>
  )
}
