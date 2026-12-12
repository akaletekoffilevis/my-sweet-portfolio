import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, FileDown, MapPin, Sparkles, Award, Code2, Mail } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { useT, tpl } from "../i18n";
import { usePageSEO } from "../hooks/usePageSEO";
import TiltCard from "../components/TiltCard";
import type { Project } from "../types";

const FEATURED_IDS = ["scaffolder-cli", "dotnetniger", "taskly"];

export default function Home() {
  const { profile, projects, certifications } = usePortfolio();
  const t = useT();
  const [selected, setSelected] = useState<Project | null>(null);
  usePageSEO(t.home.seoTitle, t.home.seoDesc, "/");

  const featured = FEATURED_IDS.map((id) => projects.find((p) => p.id === id)).filter(
    (p): p is Project => !!p,
  );

  return (
    <div className="wrap py-8 sm:py-12">
      {/* Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">

        {/* Hero card (grande) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card bg-base-200 shadow-xl col-span-1 sm:col-span-2 lg:col-span-2 lg:row-span-2 overflow-hidden relative"
        >
          <div className="card-body justify-between">
            <div>
              <span className="kicker">{t.home.kicker}</span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter mt-3 text-base-content" data-optical>
                {profile.name.split(" ")[0]}{" "}
                <span className="text-primary">{profile.name.split(" ").slice(1).join(" ")}</span>
              </h1>
              <p className="mt-4 text-base-content/70 max-w-md">
                {t.home.leadBefore}
                <span className="text-primary font-semibold">C#, .NET, Blazor</span>
                {t.home.leadAfter}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <Link to="/projets" className="btn btn-primary">
                {t.home.ctaProjects} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                {t.home.ctaContact}
              </Link>
              <a href="/cv_koffi_levis_akalete.pdf" download className="btn btn-ghost btn-sm">
                <FileDown className="w-4 h-4" /> {t.home.ctaCv}
              </a>
            </div>
          </div>
          {/* 3D cube */}
          <div className="absolute -right-6 -bottom-6 opacity-40 pointer-events-none hidden lg:block" aria-hidden="true">
            <div className="hero-3d">
              <div className="hero-cube">
                <div className="face front">C#</div>
                <div className="face back">.NET</div>
                <div className="face right">Blazor</div>
                <div className="face left">Flutter</div>
                <div className="face top">API</div>
                <div className="face bottom">React</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card bg-base-200 shadow-xl col-span-1 sm:col-span-1 lg:col-span-1"
        >
          <div className="card-body">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="kicker">Stats</span>
            </div>
            <div className="space-y-3">
              {profile.metrics.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between">
                  <span className="text-sm text-base-content/60">{m.label}</span>
                  <span className="text-2xl font-bold text-primary">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Location card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="card bg-base-200 shadow-xl col-span-1 sm:col-span-1 lg:col-span-1"
        >
          <div className="card-body justify-center items-center text-center">
            <MapPin className="w-8 h-8 text-primary mb-2" />
            <p className="font-semibold">{profile.location}</p>
            <p className="text-xs text-base-content/60">{t.bio.available}</p>
            <span className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-xs text-success">Disponible</span>
            </span>
          </div>
        </motion.div>

        {/* Projets phares card (large) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card bg-base-200 shadow-xl col-span-1 sm:col-span-2 lg:col-span-2 lg:row-span-2"
        >
          <div className="card-body">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-primary" />
                <h2 className="card-title">{t.home.featuredTitle}</h2>
              </div>
              <Link to="/projets" className="btn btn-ghost btn-sm">{t.home.featuredAll}</Link>
            </div>
            <div className="space-y-3">
              {featured.map((p) => (
                <TiltCard key={p.id} className="rounded-box">
                  <div className="flex items-center gap-3 p-3 rounded-box bg-base-300/40 hover:bg-base-300 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{p.title}</p>
                      <p className="text-xs text-base-content/60 truncate">{p.description.slice(0, 60)}…</p>
                    </div>
                    <div className="flex gap-1">
                      {p.techStack.slice(0, 2).map((tech) => (
                        <span key={tech} className="badge badge-sm badge-outline">{tech}</span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Compétences card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="card bg-base-200 shadow-xl col-span-1 sm:col-span-1 lg:col-span-1"
        >
          <div className="card-body">
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-5 h-5 text-primary" />
              <span className="kicker">Skills</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile && ["C#", ".NET", "Blazor", "Flutter", "React", "TS"].map((s) => (
                <span key={s} className="badge badge-primary badge-outline">{s}</span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Certifications card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="card bg-base-200 shadow-xl col-span-1 sm:col-span-1 lg:col-span-1"
        >
          <div className="card-body">
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-5 h-5 text-secondary" />
              <span className="kicker">Certs</span>
            </div>
            <p className="text-3xl font-bold text-secondary">{certifications.length}+</p>
            <p className="text-xs text-base-content/60">certifications vérifiables</p>
            <Link to="/a-propos" className="btn btn-ghost btn-sm mt-2">{t.home.certsLink}</Link>
          </div>
        </motion.div>

        {/* Contact card (large) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="card bg-gradient-to-br from-primary/20 to-secondary/20 shadow-xl col-span-1 sm:col-span-2 lg:col-span-2"
        >
          <div className="card-body flex-row items-center justify-between gap-4">
            <div>
              <h2 className="card-title">{t.home.ctaBandTitle}</h2>
              <p className="text-sm text-base-content/70">{t.home.ctaBandDesc}</p>
            </div>
            <Link to="/contact" className="btn btn-primary">
              <Mail className="w-4 h-4" /> {t.home.ctaBandBtn}
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
}