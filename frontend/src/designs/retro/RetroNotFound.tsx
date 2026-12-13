import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Star } from 'lucide-react'
import { SEO } from '../../components/SEO'
import { useSite } from '../../lib/site'

export function RetroNotFound() {
  const { content, lang } = useSite()
  const ui = content.ui[lang]
  const copy =
    lang === 'fr'
      ? {
          title: 'Oups, page introuvable',
          body: 'Cette adresse ne correspond à aucune page du portfolio. Le lien est peut-être ancien ou mal orthographié.',
          seo: 'Page introuvable — Koffi Lévis AKALETE',
          note: 'même les meilleurs se perdent',
        }
      : {
          title: 'Oops, page not found',
          body: 'This address does not match any page of the portfolio. The link may be old or mistyped.',
          seo: 'Page not found — Koffi Lévis AKALETE',
          note: 'even the best get lost',
        }

  return (
    <>
      <SEO title={copy.seo} description={copy.body} />
      <section className="relative overflow-hidden bg-fuchsia-100">
        <div className="play-grid pointer-events-none absolute inset-0 opacity-55" aria-hidden="true" />
        <div className="relative mx-auto grid min-h-[72vh] max-w-[1280px] items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="inline-flex -rotate-2 items-center gap-2 rounded-none border-2 border-fuchsia-900 bg-coral px-3 py-1 font-play text-[11px] font-bold text-white">
              <Star size={12} className="fill-white" aria-hidden="true" />
              Erreur 404
            </span>
            <h1 className="mt-4 font-play text-[clamp(6rem,20vw,16rem)] font-black leading-[0.7] tracking-[-0.08em]">
              4<span className="inline-block rotate-12 text-coral-deep">0</span>4
            </h1>
            <h2 className="mt-5 font-play text-[clamp(1.6rem,3.2vw,2.6rem)] font-black tracking-[-0.04em]">
              {copy.title}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-fuchsia-950/65">{copy.body}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-none border-2 border-fuchsia-900 bg-fuchsia-600 px-5 py-3 font-play text-[12px] font-bold text-yellow-100 transition-transform hover:-rotate-2 hover:bg-cyan-300 hover:text-fuchsia-950"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                {ui.nav.home}
              </Link>
              <Link
                to="/projets"
                className="inline-flex items-center gap-2 rounded-none border-2 border-fuchsia-900 bg-yellow-200 px-5 py-3 font-play text-[12px] font-bold transition-transform hover:rotate-2 hover:bg-sky"
              >
                {ui.nav.projects}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-5" aria-hidden="true">
            <div className="relative mx-auto flex aspect-square max-w-[300px] rotate-3 items-center justify-center rounded-[36px] border-2 border-fuchsia-900 bg-sky shadow-[6px_6px_0_0_#141414]">
              <span className="font-hand text-[clamp(4rem,10vw,7rem)] font-bold text-fuchsia-950/35">?</span>
              <Star
                size={26}
                className="absolute -left-3 -top-3 rotate-12 fill-lemon text-fuchsia-950"
                aria-hidden="true"
              />
              <Star
                size={18}
                className="absolute -bottom-2 right-4 -rotate-12 fill-coral text-fuchsia-950"
                aria-hidden="true"
              />
            </div>
            <p className="mt-5 text-center font-hand text-xl text-fuchsia-950/55">{copy.note}</p>
          </div>
        </div>
      </section>
    </>
  )
}
