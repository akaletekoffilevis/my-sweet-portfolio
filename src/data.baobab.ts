import type { Lang } from "./i18n";
import type { Project } from "./types";

/**
 * Projet Le Baobab Gabonais, dans les deux langues du site.
 * Fusionné en tête de PROJECTS_DATA dans PortfolioContext.
 */
export const BAOBAB_PROJECTS: Record<Lang, Project> = {
  fr: {
    id: "baobab-gabonais",
    category: "web",
    title: "Le Baobab Gabonais",
    period: "2026",
    description:
      "Site vitrine d’un restaurant de cuisine gabonnaise à Niamey : menu, histoire, galerie, réservation. Design éditorial chaleureux, responsive et accessible.",
    techStack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Vercel"],
    liveUrl: "https://baobab-gabonais.vercel.app"
  },
  en: {
    id: "baobab-gabonais",
    category: "web",
    title: "Le Baobab Gabonais",
    period: "2026",
    description:
      "Showcase site for a Gabonese restaurant in Niamey: menu, story, gallery, booking. Warm editorial design, responsive and accessible.",
    techStack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Vercel"],
    liveUrl: "https://baobab-gabonais.vercel.app"
  }
};
