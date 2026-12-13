import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from '../../components/BrandIcon'
import { Reveal } from '../../components/Reveal'
import { SEO } from '../../components/SEO'
import { PROJECT_FILTERS, categoryLabel } from '../../lib/content'
import { useSite } from '../../lib/site'
import type { ProjectCategory } from '../../types'

type FilterValue = 'all' | ProjectCategory

export function SwissProjects() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const projects = content.projects[lang]
  const [filter, setFilter] = useState<FilterValue>('all')

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter, projects],
  )

  return (
    <>
      <SEO title={ui.projetsPage.seoTitle} description={ui.projetsPage.seoDesc} />
      <section className="border-b border-neutral-900 bg-white">
        <div className="mx-auto max-w-[1320px] px-5 pb-14 pt-10 md:px-10 md:pb-20 md:pt-14">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-900/55 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            {ui.nav.home}
          </Link>

          <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-red-600">
                Portfolio — {projects.length} {lang === 'fr' ? 'réalisations' : 'builds'}
              </p>
              <h1 className="mt-4 font-sans text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.86] tracking-[-0.06em]">
                {ui.nav.projects}
              </h1>
            </div>
            <div className="md:col-span-4">
              <p className="max-w-md text-sm leading-relaxed text-neutral-900/70 md:text-base">
                {ui.projetsPage.lead}
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-900/45">
                {lang === 'fr' ? 'Open source · liens vérifiables' : 'Open source · verifiable links'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-10 md:py-16">
          <div
            role="group"
            aria-label={ui.projects.filterAria}
            className="flex flex-wrap items-center gap-2 border-b border-neutral-900/20 pb-6"
          >
            {PROJECT_FILTERS.map((key) => {
              const label = key === 'all' ? ui.projects.filters.all : ui.projects.filters[key]
              const count =
                key === 'all'
                  ? projects.length
                  : projects.filter((project) => project.category === key).length
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={filter === key}
                  className={`inline-flex items-center gap-2 border px-3.5 py-2 text-[11px] font-semibold transition-colors ${
                    filter === key
                      ? 'border-neutral-900 bg-red-600 text-white'
                      : 'border-neutral-900/20 bg-white text-neutral-900/65 hover:border-neutral-900 hover:text-neutral-900'
                  }`}
                >
                  {label}
                  <span className={`font-mono text-[9px] ${filter === key ? 'text-white/55' : 'text-neutral-900/35'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <p className="mt-4 text-[11px] text-neutral-900/45" aria-live="polite">
            {filtered.length} {lang === 'fr' ? 'projet(s) affiché(s)' : 'project(s) shown'}
          </p>

          <div className="mt-6 border-t border-neutral-900/20">
            {filtered.map((project, index) => {
              const live = project.liveUrl ?? project.demoUrl
              return (
                <Reveal key={project.id} delay={Math.min(index, 5) * 0.03}>
                  <article
                    id={project.id}
                    className="group grid gap-5 border-b border-neutral-900/20 py-8 transition-colors hover:bg-white/60 md:grid-cols-12 md:gap-8 md:py-10"
                  >
                    <div className="flex items-start gap-4 md:col-span-2">
                      <span className="font-sans text-xl font-semibold tracking-[-0.04em] text-neutral-900/25">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-red-600">
                          {categoryLabel(ui, project.category)}
                        </p>
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-900/40">
                          {project.period}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-7">
                      <h2 className="font-sans text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.03em]">
                        {project.title}
                      </h2>
                      <p className="mt-2.5 max-w-3xl text-[13px] leading-relaxed text-neutral-900/65">
                        {project.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="border border-neutral-900/15 bg-white px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.08em] text-neutral-900/55"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-start gap-3 text-[11px] font-semibold md:col-span-3 md:justify-end">
                      {live ? (
                        <a
                          href={live}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 border border-neutral-900 px-3 py-2 transition-colors hover:bg-red-600 hover:text-white"
                        >
                          <ExternalLink size={12} aria-hidden="true" />
                          {ui.projects.live}
                        </a>
                      ) : null}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 border border-neutral-900/25 px-3 py-2 transition-colors hover:border-neutral-900 hover:bg-white"
                        >
                          <GithubIcon size={12} />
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
            <p className="py-16 text-center text-sm text-neutral-900/50">
              {lang === 'fr' ? 'Aucun projet dans cette catégorie.' : 'No project in this category.'}
            </p>
          ) : null}

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-neutral-900 bg-red-600 p-6 text-white sm:flex-row sm:items-center md:p-8">
            <div>
              <h2 className="font-sans text-2xl font-semibold tracking-[-0.03em]">{ui.home.ctaBandTitle}</h2>
              <p className="mt-1 text-sm text-white/60">{ui.home.ctaBandDesc}</p>
            </div>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 bg-white px-5 py-3 text-[12px] font-semibold text-neutral-900 transition-colors hover:bg-red-600 hover:text-white"
            >
              {ui.home.ctaBandBtn}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
