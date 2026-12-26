# Portfolio — Koffi Lévis AKALETE

Portfolio personnel de **Koffi Lévis AKALETE**, développeur full stack junior (Niamey, Niger). Site bilingue (FR/EN) avec tableau de bord d'administration et API backend.

**Site en ligne :** [akaletekoffilevis.vercel.app](https://akaletekoffilevis.vercel.app)

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite" alt="Vite 8">
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/license-MIT-yellow?style=flat-square" alt="License">
</p>

## Fonctionnalités

- **Bilingue FR/EN** avec bascule de langue mémorisée.
- **Design dynamique** : plusieurs layouts (playful par défaut), sélectionnables depuis l'admin.
- **Sections** : accueil, à propos, compétences, projets, certifications, services, parcours, méthode, soft skills, contact.
- **Accessibilité** : menu d'accessibilité, navigation clavier, focus visible.
- **SEO** : métadonnées, sitemap, robots.txt, Open Graph, JSON-LD.
- **PWA** : service worker, manifeste, installation.
- **Formulaire de contact** avec honeypot anti-spam.
- **Synchronisation live** : le front interroge l'API toutes les 6 s pour détecter un changement de design.
- **Contenu dynamique** : tout le contenu (profil, compétences, projets, certifications…) est chargé depuis l'API.

## Stack

| Élément | Choix |
|---|---|
| Framework | React 19 |
| Build | Vite 8 |
| Langage | TypeScript (strict) |
| Styles | Tailwind CSS 4 |
| Routing | React Router 7 |
| Animations | Motion (Framer Motion) |
| Icônes | Lucide React |
| Lint | Oxlint |
| Analytics | Vercel Analytics |
| Backend | Portfolio API (ASP.NET Core 10) — voir `portfolio-api` |

## Architecture

```
src/
├── components/     # Composants réutilisables (SEO, accessibilité, switcher, …)
├── content/        # portfolio.json (fallback statique)
├── designs/        # Layouts alternatifs (playful, …) + registry
├── lib/            # api, content, design, site, theme, useContactForm
├── App.tsx         # Point d'entrée React
├── main.tsx        # Bootstrap
└── index.css       # Styles globaux (Tailwind)
docs/
└── API.md          # Endpoints consommés par le front
public/             # Assets statiques (images, CV, certificats, sitemap, robots, sw)
```

## Démarrer

Prérequis : Node 20+, npm.

```bash
npm install
cp .env.example .env.local   # puis renseigner VITE_API_URL
npm run dev                  # http://localhost:5173
npm run build                # build de production (génère aussi le PDF du CV)
npm run lint                 # Oxlint
npm run preview              # prévisualiser le build
```

## Variables d'environnement

| Variable | Rôle | Défaut |
|---|---|---|
| `VITE_API_URL` | URL de l'API portfolio | `http://localhost:5080` |

Sans API, le front utilise le fichier `src/content/portfolio.json` comme fallback.

## API

Le front consomme l'API `portfolio-api` (ASP.NET Core 10). Voir [docs/API.md](docs/API.md) pour la liste des endpoints publics (`/api/health`, `/api/settings`, `/api/content/{lang}`, `/api/messages`).

## Déploiement

Le projet est connecté à Vercel. Chaque push sur `main` déclenche un build et un déploiement sur [akaletekoffilevis.vercel.app](https://akaletekoffilevis.vercel.app).

## Licence

Distribué sous licence **MIT**. Voir le fichier [LICENSE](LICENSE).

---

*Portfolio de Koffi Lévis AKALETE — Niamey, Niger.*