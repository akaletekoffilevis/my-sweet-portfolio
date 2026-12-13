import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SEO } from '../../components/SEO'
import { useSite } from '../../lib/site'

export function MagazineNotFound() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const copy =
    lang === 'fr'
      ? {
          title: 'Page introuvable',
          body: 'Cette adresse ne correspond à aucune page du portfolio. Le lien est peut-être ancien ou mal orthographié.',
          seo: 'Page introuvable — Koffi Lévis AKALETE',
        }
      : {
          title: 'Page not found',
          body: 'This address does not match any page of the portfolio. The link may be old or mistyped.',
          seo: 'Page not found — Koffi Lévis AKALETE',
        }

  return (
    <>
      <SEO title={copy.seo} description={copy.body} />
      <section className="relative overflow-hidden bg-stone-100">
        <div className="mx-auto grid min-h-[70vh] max-w-[1320px] items-center gap-10 px-5 py-20 md:grid-cols-12 md:px-10">
          <div className="md:col-span-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-amber-700">Erreur 404</p>
            <h1 className="mt-4 font-serif text-[clamp(7rem,22vw,18rem)] font-semibold leading-[0.72] tracking-[-0.09em]">
              404
            </h1>
            <h2 className="mt-6 font-serif text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold tracking-[-0.04em]">
              {copy.title}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-900/65">{copy.body}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-stone-900 px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-amber-600-deep"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                {ui.nav.home}
              </Link>
              <Link
                to="/projets"
                className="inline-flex items-center gap-2 border border-stone-300 px-5 py-3 text-[12px] font-semibold transition-colors hover:bg-stone-900 hover:text-white"
              >
                {ui.nav.projects}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-5" aria-hidden="true">
            <div className="relative mx-auto aspect-square max-w-[340px]">
              <div className="absolute inset-0 rounded-full border border-stone-300/30" />
              <div className="absolute inset-8 rounded-full border border-stone-300/20" />
              <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-600" />
              <svg
                className="absolute left-[14%] top-[18%] text-stone-900/50"
                width="52"
                height="52"
                viewBox="0 0 52 52"
                fill="none"
              >
                <path d="M26 3v46M3 26h46" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
