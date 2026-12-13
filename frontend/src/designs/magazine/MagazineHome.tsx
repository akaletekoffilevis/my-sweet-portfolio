import type { ReactNode } from 'react'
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
  Phone,
  Quote,
  Send,
} from 'lucide-react'
import { CertThumb } from '../../components/CertThumb'
import { GithubIcon } from '../../components/BrandIcon'
import { CopyEmailButton } from '../../components/CopyEmailButton'
import { Icon } from '../../components/Icon'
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
  type SkillCategory,
  whatsappHref,
} from '../../lib/content'
import { useContactForm } from '../../lib/useContactForm'
import { useSite } from '../../lib/site'
import type { Project, UIStrings } from '../../types'

interface SectionHeadProps {
  index: string
  title: string
  meta?: string
  description?: string
  action?: ReactNode
  dark?: boolean
}

function SectionHead({ index, title, meta, description, action, dark = false }: SectionHeadProps) {
  return (
    <div className={`grid gap-6 border-t pt-6 md:grid-cols-12 ${dark ? 'border-white/25' : 'border-stone-300'}`}>
      <div className="md:col-span-2">
        <span className={`font-serif text-xs font-semibold tracking-[0.16em] ${dark ? 'text-amber-600' : 'text-amber-700'}`}>
          {index}
        </span>
      </div>
      <div className="md:col-span-5">
        <h2 className="font-serif text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          {title}
        </h2>
      </div>
      <div className={`md:col-span-5 ${dark ? 'text-white/65' : 'text-stone-900/65'}`}>
        {meta ? (
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em]">{meta}</p>
        ) : null}
        {description ? <p className="mt-3 max-w-xl text-sm leading-relaxed">{description}</p> : null}
        {action ? <div className="mt-4">{action}</div> : null}
      </div>
    </div>
  )
}

function MagazineHero() {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
  const ui = content.ui[lang]
  const reduce = useReducedMotion() ?? false

  return (
    <section id="home" className="relative overflow-hidden border-b border-stone-300 bg-stone-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-16 h-[420px] w-[420px] rounded-full border border-stone-300/25 md:-right-12 md:h-[560px] md:w-[560px]" />
        <div className="absolute right-[18%] top-[22%] h-5 w-5 rounded-full bg-amber-600" />
        <div className="absolute bottom-24 left-[6%] h-28 w-28 rounded-full border border-stone-300/20" />
        <svg
          className="absolute left-[48%] top-[8%] hidden text-stone-900/40 lg:block"
          width="44"
          height="44"
          viewBox="0 0 44 44"
          fill="none"
        >
          <path d="M22 4v36M4 22h36" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <div className="magazine-grain absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 pb-10 pt-12 md:px-10 md:pb-14 md:pt-16">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div
            className="lg:col-span-7"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="inline-flex items-center gap-2 border border-stone-300/30 bg-white/50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-600-deep" aria-hidden="true" />
              {ui.home.kicker}
            </p>

            <h1
              aria-label={profile.name}
              className="mt-6 font-serif text-[clamp(3.6rem,9.4vw,8.8rem)] font-semibold leading-[0.82] tracking-[-0.065em]"
            >
              {profile.name
                .trim()
                .split(/\s+/)
                .map((part, index, parts) => (
                  <span
                    key={`${part}-${index}`}
                    className={index === parts.length - 1 ? 'block text-stone-900/90' : 'block'}
                  >
                    {part}
                  </span>
                ))}
            </h1>

            <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="max-w-lg text-base leading-relaxed text-stone-900/75 md:text-lg">
                  {ui.home.leadBefore}
                  <strong className="font-semibold text-stone-900">C#, .NET & Flutter</strong>
                  {ui.home.leadAfter}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to="/#projects"
                    className="inline-flex items-center gap-2 bg-stone-900 px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-amber-600-deep focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {ui.home.ctaProjects}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <Link
                    to="/#contact"
                    className="inline-flex items-center gap-2 border border-stone-300 px-5 py-3 text-[12px] font-semibold transition-colors hover:bg-stone-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {ui.home.ctaContact}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <a
                    href={profile.cvUrl || "/cv_koffi_levis_akalete.pdf"}
                    download
                    className="inline-flex items-center gap-2 px-2 py-3 text-[12px] font-semibold text-stone-900/70 underline-offset-4 transition-colors hover:text-stone-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <Download size={15} aria-hidden="true" />
                    {ui.home.ctaCv}
                  </a>
                </div>
              </div>
              <SocialLinks className="sm:justify-end" />
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-none"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative ml-auto aspect-square w-[86%]">
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-full bg-amber-600" aria-hidden="true" />
              <div className="absolute inset-0 overflow-hidden rounded-full border-2 border-stone-300 bg-white">
                <img
                  src={profile.avatarUrl}
                  alt={portraitAlt(ui, profile)}
                  className="h-full w-full object-cover"
                  width="720"
                  height="720"
                  fetchPriority="high"
                />
              </div>
              <div className="absolute -left-3 bottom-6 flex h-20 w-20 -rotate-6 items-center justify-center rounded-full border border-stone-300 bg-white text-center font-serif text-[10px] font-semibold leading-tight tracking-[0.02em] shadow-[3px_3px_0_0_#141414]">
                10000
                <br />
                CODEURS
              </div>
            </div>
            <p className="mt-5 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-stone-900/55">
              {ui.bio.figPortrait} · Niamey, Niger
            </p>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-0 border-t border-stone-300/40 sm:grid-cols-3">
          {profile.metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`py-5 sm:px-6 ${index > 0 ? 'border-t border-stone-300/25 sm:border-l sm:border-t-0' : ''} ${index === 0 ? 'sm:pl-0' : ''}`}
            >
              <p className="font-serif text-[clamp(1.45rem,2.6vw,2.5rem)] font-semibold leading-none tracking-[-0.04em]">
                {metric.value}
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em]">{metric.label}</p>
              <p className="mt-1 text-[11px] leading-snug text-stone-900/60">{metric.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function MagazineAbout() {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
  const about = content.ui[lang].about
  const softSkills = content.softSkills[lang]
  const timeline = content.timeline[lang]

  return (
    <section id="about" className="on-dark bg-stone-900 text-white">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <SectionHead
          index="01 / À propos"
          title={about.heroTitle}
          meta={about.bioLead}
          description={profile.bio}
          dark
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
              {about.softTitle}
            </h3>
            <p className="mt-2 text-sm text-white/55">{about.softMeta}</p>
            <div className="mt-6 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
              {softSkills.map((skill) => (
                <article key={skill.title} className="group bg-stone-900 p-5 transition-colors hover:bg-white/[0.05]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-amber-600">
                    <Icon name={skill.icon} size={17} />
                  </span>
                  <h4 className="mt-4 font-serif text-base font-semibold">{skill.title}</h4>
                  <p className="mt-2 text-[12px] leading-relaxed text-white/60">{skill.desc}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-[11px] text-white/55">
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} aria-hidden="true" />
                {profile.location}
              </span>
              {profile.certUrl ? (
                <a
                  href={profile.certUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-amber-600 hover:underline"
                >
                  Microsoft C# certificate
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
                  {about.timelineTitle}
                </h3>
                <p className="mt-2 text-sm text-white/55">{about.timelineMeta}</p>
              </div>
              <span className="font-serif text-[10px] text-white/35">2024 — 2026</span>
            </div>

            <ol className="mt-7 border-l border-white/20">
              {timeline.map((item) => (
                <li key={`${item.period}-${item.title}`} className="relative pb-7 pl-6 last:pb-0">
                  <span
                    className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full border ${
                      item.current ? 'border-coral bg-amber-600' : 'border-white/50 bg-stone-900'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-600">
                      {item.period}
                    </p>
                    {item.current ? (
                      <span className="border border-white/20 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-white/60">
                        {about.present}
                      </span>
                    ) : null}
                  </div>
                  <h4 className="mt-1.5 font-serif text-lg font-semibold tracking-[-0.02em]">{item.title}</h4>
                  <p className="mt-1.5 max-w-2xl text-[12px] leading-relaxed text-white/60">{item.desc}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-white/15 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] text-white/50"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function MagazineServices() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const services = content.services[lang]

  return (
    <section id="services" className="border-b border-stone-300 bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <SectionHead
          index="02 / Services"
          title={ui.nav.services}
          meta={`${services.length} ${lang === 'fr' ? 'services' : 'services'}`}
          description={ui.servicesPage.lead}
          action={
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 text-[11px] font-semibold underline decoration-coral-deep decoration-2 underline-offset-4 hover:text-amber-700"
            >
              {ui.servicesPage.ctaBtn}
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid gap-x-14 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 2) * 0.05}>
              <article className="group grid grid-cols-[auto_1fr] gap-4 border-t border-stone-300/15 py-6 transition-colors hover:bg-stone-100/35">
                <div className="flex flex-col items-center gap-2">
                  <span className="font-serif text-[10px] font-semibold text-stone-900/35">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center border border-stone-300/20 bg-stone-50 transition-colors group-hover:border-coral group-hover:bg-amber-600 group-hover:text-white">
                    <Icon name={service.icon} size={17} />
                  </span>
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg font-semibold tracking-[-0.02em]">{service.title}</h3>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-stone-900/45">
                      {service.tech}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-stone-900/65">{service.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectLinks({ project, ui }: { project: Project; ui: UIStrings }) {
  const live = project.liveUrl ?? project.demoUrl
  return (
    <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold">
      {live ? (
        <a
          href={live}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
        >
          <ExternalLink size={13} aria-hidden="true" />
          {ui.projects.live}
        </a>
      ) : null}
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
        >
          <GithubIcon size={13} />
          {ui.projects.source}
        </a>
      ) : null}
    </div>
  )
}

function MagazineProjects() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const projects = getFeaturedProjects(content.projects[lang])

  return (
    <section id="projects" className="border-b border-stone-300 bg-stone-50">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <SectionHead
          index="03 / Portfolio"
          title={ui.home.featuredTitle}
          meta={`${content.projects[lang].length} ${lang === 'fr' ? 'projets au total' : 'projects in total'}`}
          description={ui.home.featuredMeta}
          action={
            <Link
              to="/projets"
              className="inline-flex items-center gap-2 bg-stone-900 px-4 py-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-amber-600-deep"
            >
              {ui.home.featuredAll}
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => {
            const dark = index === 0
            return (
              <Reveal key={project.id} delay={(index % 2) * 0.06} className={index === 0 ? 'md:col-span-2' : ''}>
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden border p-6 transition-all duration-300 md:p-8 ${
                    dark
                      ? 'on-dark border-stone-300 bg-stone-900 text-white'
                      : 'border-stone-300/20 bg-white hover:border-stone-300 hover:shadow-[4px_4px_0_0_#141414]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${dark ? 'text-amber-600' : 'text-amber-700'}`}>
                        {categoryLabel(ui, project.category)}
                      </p>
                      <p className={`font-mono text-[10px] uppercase tracking-[0.14em] ${dark ? 'text-white/45' : 'text-stone-900/45'}`}>
                        {project.period}
                      </p>
                    </div>
                    <div className="mt-5 flex items-start gap-4">
                      <span
                        className={`font-serif text-[11px] font-semibold ${dark ? 'text-white/35' : 'text-stone-900/30'}`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`font-serif font-semibold leading-[1.02] tracking-[-0.035em] ${
                            dark ? 'text-[clamp(1.7rem,3.2vw,3rem)]' : 'text-[clamp(1.35rem,2.2vw,1.9rem)]'
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p
                          className={`mt-3 line-clamp-3 max-w-3xl text-[13px] leading-relaxed ${
                            dark ? 'text-white/65' : 'text-stone-900/65'
                          }`}
                        >
                          {project.description}
                        </p>
                      </div>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className={`border px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.08em] ${
                            dark ? 'border-white/20 text-white/60' : 'border-stone-300/15 text-stone-900/55'
                          }`}
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-4 ${
                      dark ? 'border-white/15' : 'border-stone-300/10'
                    }`}
                  >
                    <ProjectLinks project={project} ui={ui} />
                    <Link
                      to={`/projets#${project.id}`}
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                        dark ? 'text-white hover:text-amber-600' : 'text-stone-900 hover:text-amber-700'
                      }`}
                      aria-label={ui.projects.openAria.replace('{title}', project.title)}
                    >
                      {ui.projects.detail}
                      <ArrowUpRight size={13} aria-hidden="true" />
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

function SkillBar({
  name,
  level,
  years,
  icon,
  category,
  lang,
  ui,
}: {
  name: string
  level: number
  years: number
  icon: string
  category: SkillCategory
  lang: 'fr' | 'en'
  ui: UIStrings
}) {
  const reduce = useReducedMotion() ?? false

  return (
    <li className="border-b border-stone-300/10 py-3.5 last:border-0">
      <div className="flex items-baseline justify-between gap-3">
        <span className="flex items-center gap-2 text-[13px] font-semibold">
          <Icon name={icon} size={14} className="text-stone-900/45" />
          {name}
        </span>
        <span className="font-mono text-[10px] text-stone-900/45">
          {formatYears(years, lang)} {ui.skills.years}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-3">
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
          className="h-1.5 flex-1 overflow-hidden bg-stone-900/10"
        >
          <motion.div
            className="h-full bg-amber-600-deep"
            initial={reduce ? false : { width: 0 }}
            whileInView={reduce ? undefined : { width: `${level}%` }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={reduce ? { width: `${level}%` } : undefined}
          />
        </div>
        <span className="w-8 text-right font-mono text-[10px] text-stone-900/55">{level}%</span>
      </div>
    </li>
  )
}

function MagazineSkills() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const skills = content.skills[lang]

  return (
    <section id="skills" className="border-b border-stone-300 bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <SectionHead
          index="04 / Compétences"
          title={ui.nav.skills}
          meta={ui.skills.meta.replace('{n}', String(skills.length))}
          description={
            lang === 'fr'
              ? 'Des bases solides construites projet après projet — niveau actuel, en progression continue.'
              : 'Solid foundations built project after project — current level, continuously improving.'
          }
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => {
            const items = skills.filter((skill) => skill.category === category)
            return (
              <Reveal key={category} delay={(index % 2) * 0.06}>
                <div className="h-full border border-stone-300/20 bg-stone-50 p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-xl font-semibold tracking-[-0.02em]">
                      {ui.skills[category]}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-900/40">
                      {String(index + 1).padStart(2, '0')} · {items.length}
                    </span>
                  </div>
                  <ul className="mt-3">
                    {items.map((skill) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        years={skill.experienceYears}
                        icon={skill.icon}
                        category={category}
                        lang={lang}
                        ui={ui}
                      />
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function MagazineCertifications() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const certs = content.certifications[lang]

  return (
    <section id="certifications" className="border-b border-stone-300 bg-stone-50">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <SectionHead
          index="05 / Certifications"
          title={ui.nav.certifications}
          meta={`${certs.length} ${lang === 'fr' ? 'certifications vérifiables' : 'verifiable certifications'}`}
          description={ui.certs.meta}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                  className="group flex h-full flex-col border border-stone-300/20 bg-white transition-all hover:-translate-y-1 hover:border-stone-300 hover:shadow-[4px_4px_0_0_#141414]"
                >
                  <CertThumb
                    cert={cert}
                    alt={certAlt(ui, cert)}
                    unavailableLabel={ui.certs.previewUnavailable}
                    className="aspect-[4/3] w-full border-b border-stone-300/15 bg-stone-100/40"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-amber-700">
                      {cert.issuer}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[15px] font-semibold leading-snug tracking-[-0.01em]">
                      {cert.title}
                    </h3>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-[10px] text-stone-900/50">
                      <span>{cert.date}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-stone-900/70 group-hover:text-amber-700">
                        {cert.kind === 'pdf' ? ui.certs.viewPdf : ui.certs.verify}
                        {external ? <ExternalLink size={11} aria-hidden="true" /> : <ArrowUpRight size={11} aria-hidden="true" />}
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

function MagazineMethod() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const method = content.method[lang]

  return (
    <section id="method" className="border-b border-stone-300 bg-stone-100">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <SectionHead
          index="06 / Méthode"
          title={ui.servicesPage.methodTitle}
          meta={ui.servicesPage.methodMeta}
          description={ui.servicesPage.lead}
        />
        <div className="mt-10 grid gap-px border border-stone-300/20 bg-stone-900/20 sm:grid-cols-2 lg:grid-cols-3">
          {method.map((step) => (
            <article key={step.step} className="bg-stone-100 p-6 transition-colors hover:bg-white/55">
              <p className="font-serif text-3xl font-semibold tracking-[-0.04em] text-amber-700">{step.step}</p>
              <h3 className="mt-5 font-serif text-lg font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-stone-900/65">{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function MagazineTestimonials() {
  const { content, lang } = useSite()
  const items = content.testimonials[lang]
  const copy =
    lang === 'fr'
      ? {
          title: 'Témoignages',
          emptyTitle: 'Aucun témoignage publié pour l’instant',
          emptyBody:
            'Les retours de collaboration apparaîtront ici dès qu’ils seront disponibles. Pas de citation inventée, pas de faux client.',
        }
      : {
          title: 'Testimonials',
          emptyTitle: 'No testimonials published yet',
          emptyBody:
            'Collaboration feedback will appear here as soon as it is available. No invented quotes, no fake clients.',
        }

  return (
    <section id="testimonials" className="border-b border-stone-300 bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <SectionHead
          index="07 / Retours"
          title={copy.title}
          meta={items.length > 0 ? `${items.length}` : '—'}
          description={copy.emptyBody}
        />
        {items.length > 0 ? (
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {items.map((item, index) => (
              <blockquote
                key={item.id ?? `${item.name ?? 'quote'}-${index}`}
                className="border border-stone-300/20 bg-stone-50 p-6"
              >
                <Quote size={20} className="text-amber-700" aria-hidden="true" />
                <p className="mt-3 text-sm leading-relaxed">{item.text}</p>
                <footer className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-900/55">
                  {item.name}
                  {item.role ? ` — ${item.role}` : ''}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-dashed border-stone-300/30 bg-stone-50 p-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-stone-300/25 text-stone-900/40">
                <Quote size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold">{copy.emptyTitle}</h3>
                <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-stone-900/55">{copy.emptyBody}</p>
              </div>
            </div>
            <Link
              to="/#contact"
              className="inline-flex shrink-0 items-center gap-2 border border-stone-300 px-4 py-2.5 text-[11px] font-semibold hover:bg-stone-900 hover:text-white"
            >
              {content.ui[lang].bio.contact}
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

function MagazineContact() {
  const { content, lang } = useSite()
  const profile = content.profile[lang]
  const ui = content.ui[lang]
  const t = ui.contact
  const { values, errors, status, serverError, setField, reset, submit } = useContactForm()

  return (
    <section id="contact" className="border-b border-stone-300 bg-stone-50">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <SectionHead
          index="08 / Contact"
          title={ui.contactPage.heroTitle}
          meta={ui.contactPage.availability}
          description={ui.contactPage.lead}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              {ui.home.ctaBandTitle}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-900/65">{ui.home.ctaBandDesc}</p>

            <ul className="mt-8 space-y-4 text-sm">
              {profile.socials.email ? (
                <li className="flex items-center justify-between gap-4 border-t border-stone-300/15 pt-4">
                  <span className="inline-flex items-center gap-3 text-stone-900/60">
                    <Mail size={16} aria-hidden="true" />
                    {t.email}
                  </span>
                  <a
                    href={`mailto:${profile.socials.email}`}
                    className="font-semibold hover:text-amber-700 hover:underline"
                  >
                    {profile.socials.email}
                  </a>
                </li>
              ) : null}
              <li className="flex items-center justify-between gap-4 border-t border-stone-300/15 pt-4">
                <span className="inline-flex items-center gap-3 text-stone-900/60">
                  <Phone size={16} aria-hidden="true" />
                  {t.phone}
                </span>
                <a href={phoneHref(profile.phone)} className="font-semibold hover:text-amber-700 hover:underline">
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-center justify-between gap-4 border-t border-stone-300/15 pt-4">
                <span className="inline-flex items-center gap-3 text-stone-900/60">
                  <MapPin size={16} aria-hidden="true" />
                  {profile.location}
                </span>
                <span className="text-[11px] text-stone-900/45">{t.timezone}</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CopyEmailButton />
              <a
                href={whatsappHref(profile.phone, t.whatsappMsg)}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 border border-stone-300/25 px-3 py-2 text-xs font-semibold hover:bg-stone-900 hover:text-white"
              >
                WhatsApp
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8">
              <SocialLinks />
            </div>

            <div className="mt-8 border border-stone-300/20 bg-white p-5">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-900/50">
                {t.nextTitle}
              </h4>
              <ol className="mt-3 space-y-2">
                {t.nextSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-[12px] text-stone-900/70">
                    <span className="font-serif text-[10px] font-semibold text-amber-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <a
              href={profile.cvUrl || "/cv_koffi_levis_akalete.pdf"}
              download
              className="mt-4 flex items-center justify-between gap-4 border border-stone-300/20 bg-white p-5 transition-colors hover:border-stone-300"
            >
              <div>
                <p className="font-serif text-sm font-semibold">{t.cvTitle}</p>
                <p className="mt-0.5 text-[11px] text-stone-900/55">{t.cvDesc}</p>
              </div>
              <Download size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-stone-300 bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-stone-300/15 pb-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-700">
                    {t.form}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold tracking-[-0.03em]">
                    {t.formTitle}
                  </h3>
                </div>
                <p className="text-[11px] text-stone-900/45">{t.formHint}</p>
              </div>

              {status === 'success' ? (
                <div role="status" className="py-10 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-stone-900 text-white">
                    <CheckCircle2 size={26} aria-hidden="true" />
                  </span>
                  <h4 className="mt-5 font-serif text-2xl font-semibold tracking-[-0.03em]">
                    {t.successTitle}
                  </h4>
                  <p className="mt-2 text-sm text-stone-900/60">{t.successSub}</p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-6 inline-flex items-center gap-2 bg-stone-900 px-5 py-2.5 text-[12px] font-semibold text-white hover:bg-amber-600-deep"
                  >
                    {t.send}
                    <Send size={14} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="mt-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="magazine-name" className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-900/60">
                        {t.name} <span className="text-amber-700">*</span>
                      </label>
                      <input
                        id="magazine-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(event) => setField('name', event.target.value)}
                        placeholder={t.yourName}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'magazine-name-error' : undefined}
                        className="mt-1.5 w-full border-0 border-b border-stone-300/25 bg-transparent px-0 py-2.5 text-sm outline-none transition-colors placeholder:text-stone-900/30 focus:border-stone-300"
                      />
                      {errors.name ? (
                        <p id="magazine-name-error" role="alert" className="mt-1.5 text-[11px] text-amber-700">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="magazine-email" className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-900/60">
                        {t.email} <span className="text-amber-700">*</span>
                      </label>
                      <input
                        id="magazine-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(event) => setField('email', event.target.value)}
                        placeholder={t.yourEmail}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'magazine-email-error' : undefined}
                        className="mt-1.5 w-full border-0 border-b border-stone-300/25 bg-transparent px-0 py-2.5 text-sm outline-none transition-colors placeholder:text-stone-900/30 focus:border-stone-300"
                      />
                      {errors.email ? (
                        <p id="magazine-email-error" role="alert" className="mt-1.5 text-[11px] text-amber-700">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="magazine-whatsapp" className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-900/60">
                        {t.whatsapp} <span className="normal-case tracking-normal text-stone-900/35">{t.optional}</span>
                      </label>
                      <input
                        id="magazine-whatsapp"
                        name="whatsapp"
                        type="tel"
                        autoComplete="tel"
                        value={values.whatsapp}
                        onChange={(event) => setField('whatsapp', event.target.value)}
                        placeholder={t.yourWhatsapp}
                        className="mt-1.5 w-full border-0 border-b border-stone-300/25 bg-transparent px-0 py-2.5 text-sm outline-none placeholder:text-stone-900/30 focus:border-stone-300"
                      />
                    </div>

                    <div>
                      <label htmlFor="magazine-subject" className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-900/60">
                        {t.subject}
                      </label>
                      <select
                        id="magazine-subject"
                        name="subject"
                        value={values.subject}
                        onChange={(event) => setField('subject', event.target.value)}
                        className="mt-1.5 w-full border-0 border-b border-stone-300/25 bg-transparent px-0 py-2.5 text-sm outline-none focus:border-stone-300"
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

                  <div className="mt-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <label htmlFor="magazine-message" className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-900/60">
                        {t.message} <span className="text-amber-700">*</span>
                      </label>
                      <span className="text-[10px] text-stone-900/35">{t.messageMax}</span>
                    </div>
                    <textarea
                      id="magazine-message"
                      name="message"
                      rows={5}
                      maxLength={600}
                      value={values.message}
                      onChange={(event) => setField('message', event.target.value)}
                      placeholder={t.yourMessage}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'magazine-message-error' : undefined}
                      className="mt-1.5 w-full resize-y border border-stone-300/20 bg-stone-50 px-3 py-3 text-sm outline-none placeholder:text-stone-900/30 focus:border-stone-300"
                    />
                    {errors.message ? (
                      <p id="magazine-message-error" role="alert" className="mt-1.5 text-[11px] text-amber-700">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                    <label htmlFor="magazine-hp">{t.honeypotLabel}</label>
                    <input
                      id="magazine-hp"
                      name="_hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values._hp}
                      onChange={(event) => setField('_hp', event.target.value)}
                    />
                  </div>

                  {status === 'error' ? (
                    <div role="alert" className="mt-5 flex items-start gap-3 border border-coral-deep/40 bg-stone-100/60 p-3 text-[12px] text-amber-700">
                      <CircleAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">{serverError}</p>
                        <p className="mt-0.5 text-stone-900/60">{t.errorSub}</p>
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[10px] text-stone-900/40">{t.formHint}</p>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="inline-flex items-center gap-2 bg-stone-900 px-6 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-amber-600-deep disabled:cursor-wait disabled:opacity-60"
                    >
                      {status === 'sending' ? (
                        <>
                          <LoaderCircle size={15} className="animate-spin" aria-hidden="true" />
                          {t.sending}
                        </>
                      ) : (
                        <>
                          {t.send}
                          <Send size={15} aria-hidden="true" />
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
    </section>
  )
}

export function MagazineHome() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]

  return (
    <>
      <SEO title={ui.home.seoTitle} description={ui.home.seoDesc} person />
      <MagazineHero />
      <MagazineAbout />
      <MagazineServices />
      <MagazineProjects />
      <MagazineSkills />
      <MagazineCertifications />
      <MagazineMethod />
      <MagazineTestimonials />
      <MagazineContact />
    </>
  )
}
