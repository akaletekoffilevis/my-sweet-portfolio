import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ExternalLink, Star } from 'lucide-react'
import { GithubIcon } from '../../components/BrandIcon'
import { Marquee } from '../../components/Marquee'
import { Reveal } from '../../components/Reveal'
import { SEO } from '../../components/SEO'
import { PROJECT_FILTERS, categoryLabel } from '../../lib/content'
import { useSite } from '../../lib/site'
import type { ProjectCategory } from '../../types'

type FilterValue = 'all' | ProjectCategory

const CARD_COLORS = ['bg-zinc-900', 'bg-sky/70', 'bg-green-500/60', 'bg-lilac/70', 'bg-mint/60']

export function TerminalProjects() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const projects = content.projects[lang]
  const [filter, setFilter] = useState<FilterValue>('all')

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter, projects],
  )

  const marqueeItems = Array.from(new Set(projects.flatMap((project) => project.techStack))).slice(0, 12)

  return (
    <>
      <SEO title={ui.projetsPage.seoTitle} description={ui.projetsPage.seoDesc} />
      <section className="relative overflow-hidden border-b-2 border-green-500 bg-green-500">
        <div className="play-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
        <Star
          size={40}
          className="absolute right-8 top-10 rotate-12 fill-coral text-green-400"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1280px] px-4 pb-12 pt-8 sm:px-6 md:pb-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md border-2 border-green-500 bg-zinc-900 px-3 py-1.5 font-mono text-[11px] font-bold transition-transform hover:-rotate-2"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            {ui.nav.home}
          </Link>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-2xl text-green-300/70">
                {lang === 'fr' ? 'tout ce que j’ai construit' : 'everything I have built'}
              </p>
              <h1 className="mt-1 font-mono text-[clamp(3rem,8.4vw,6.8rem)] font-black leading-[0.84] tracking-[-0.065em]">
                {ui.nav.projects}
                <span className="ml-3 inline-block -rotate-6 rounded-md border-2 border-green-500 bg-coral px-4 py-1 align-middle font-mono text-lg font-black text-white shadow-[3px_3px_0_0_#141414]">
                  {projects.length}
                </span>
              </h1>
            </div>
            <p className="max-w-sm rounded-md border-2 border-green-500 bg-zinc-950/90 p-4 text-sm leading-relaxed text-green-400/70 shadow-[3px_3px_0_0_#141414]">
              {ui.projetsPage.lead}
            </p>
          </div>
        </div>
        <Marquee
          items={marqueeItems}
          label={lang === 'fr' ? 'Technologies des projets' : 'Project technologies'}
          className="border-t-2 border-green-500 bg-green-600 py-2.5 text-green-100"
        />
      </section>

      <section className="bg-zinc-950">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 md:py-16">
          <div
            role="group"
            aria-label={ui.projects.filterAria}
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_FILTERS.map((key, index) => {
              const label = key === 'all' ? ui.projects.filters.all : ui.projects.filters[key]
              const count =
                key === 'all'
                  ? projects.length
                  : projects.filter((project) => project.category === key).length
              const active = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-md border-2 border-green-500 px-3.5 py-1.5 font-mono text-[12px] font-bold transition-all ${
                    active
                      ? 'bg-green-600 text-green-100 shadow-[2px_2px_0_0_#FFE66D]'
                      : 'bg-zinc-900 hover:-rotate-2 hover:bg-green-500'
                  }`}
                  style={{ transform: active ? undefined : `rotate(${index % 2 === 0 ? '-0.8deg' : '0.8deg'})` }}
                >
                  {label}
                  <span
                    className={`font-mono text-sm ${active ? 'text-lemon' : 'text-green-400/50'}`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <p className="mt-4 font-mono text-lg text-green-400/55" aria-live="polite">
            {filtered.length} {lang === 'fr' ? 'projet(s) affiché(s)' : 'project(s) shown'}
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {filtered.map((project, index) => {
              const live = project.liveUrl ?? project.demoUrl
              return (
                <Reveal key={project.id} delay={Math.min(index, 5) * 0.035}>
                  <article
                    id={project.id}
                    className={`flex h-full flex-col justify-between rounded-[26px] border-2 border-green-500 p-5 shadow-[4px_4px_0_0_#141414] transition-transform duration-300 hover:-translate-y-1 ${
                      CARD_COLORS[index % CARD_COLORS.length]
                    }`}
                    style={{ transform: `rotate(${index % 2 === 0 ? '-0.5deg' : '0.5deg'})` }}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-green-500 bg-zinc-950 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.1em]">
                          {categoryLabel(ui, project.category)}
                        </span>
                        <span className="font-mono text-lg text-green-400/50">{project.period}</span>
                      </div>
                      <h2 className="mt-4 font-mono text-[clamp(1.4rem,2.6vw,2rem)] font-black leading-[0.95] tracking-[-0.04em]">
                        {project.title}
                      </h2>
                      <p className="mt-2.5 text-[12px] leading-relaxed text-green-300/70">
                        {project.description}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-1">
                        {project.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-green-500/20 bg-zinc-900/65 px-2 py-0.5 text-[9px] font-semibold"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-green-500/20 pt-4 text-[10px] font-bold">
                      {live ? (
                        <a
                          href={live}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 rounded-md border border-green-500 bg-zinc-900 px-3 py-1.5 transition-colors hover:bg-green-500"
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
                          className="inline-flex items-center gap-1 rounded-md border border-green-500 bg-zinc-900 px-3 py-1.5 transition-colors hover:bg-green-500"
                        >
                          <GithubIcon size={11} />
                          {ui.projects.source}
                        </a>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-md border-2 border-dashed border-green-500/50 bg-zinc-900 p-10 text-center">
              <Star size={26} className="mx-auto fill-lemon" aria-hidden="true" />
              <p className="mt-3 font-mono text-base font-bold">
                {lang === 'fr' ? 'Aucun projet dans cette catégorie.' : 'No project in this category.'}
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="mt-4 rounded-md border-2 border-green-500 bg-green-500 px-4 py-2 font-mono text-xs font-bold"
              >
                {ui.projects.filters.all}
              </button>
            </div>
          ) : null}

          <div className="mt-14 rounded-[28px] border-2 border-green-500 bg-green-600 p-6 text-green-100 shadow-[6px_6px_0_0_#B3E5FC] sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-2xl text-lemon">
                  {lang === 'fr' ? 'un projet en tête ?' : 'got a project in mind?'}
                </p>
                <h2 className="mt-1 font-mono text-[clamp(1.6rem,3vw,2.4rem)] font-black leading-tight tracking-[-0.04em]">
                  {ui.home.ctaBandTitle}
                </h2>
                <p className="mt-2 max-w-lg text-sm text-green-100/65">{ui.home.ctaBandDesc}</p>
              </div>
              <Link
                to="/#contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-md border-2 border-cream bg-green-500 px-5 py-3 font-mono text-[13px] font-bold text-green-400 transition-transform hover:-rotate-2 hover:bg-zinc-900"
              >
                {ui.home.ctaBandBtn}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
