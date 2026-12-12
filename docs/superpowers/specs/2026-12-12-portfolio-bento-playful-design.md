# Design: Portfolio "Bento Playful" — Refonte complète

**Date** : 2026-12-12
**Branche** : temp
**Approche choisie** : C — Bento Playful

## Intent & Why
Refondre totalement le portfolio (contenu conservé) en grille bento colorée, animations au scroll,
micro-interactions. Objectif : impressionner (créatif/playful) tout en restant scannable par un recruteur.
Frontend React + Vite + Tailwind + DaisyUI, backend ASP.NET séparé (déjà créé).

## Goals
- Design bento grid coloré, moderne 2026.
- Animations partout (entrées stagger, hover tilt, parallax léger) + 3D (cube hero, tilt cartes).
- Multi-langue FR/EN, thèmes sombre/clair (DaisyUI themes).
- SEO max (meta, OG, JSON-LD, sitemap, perf).
- Frontend léger, rapide, appel API backend (content layer).
- Texte reformulé pour vendre (verbes d'action, résultats).

## Non-goals
- Pas de Next.js (reste React + Vite).
- Admin ASP.NET dans projet séparé (déjà créé : PortfolioApi).

## Structure (Bento Grid)
Accueil = grille bento avec cartes de tailles variées :
- Carte Hero (grande) : nom, rôle, cube 3D, CTA
- Carte Projets (large) : 3 projets phares avec aperçu
- Carte Compétences : badges animés groupés
- Carte Certifications : carousel/aperçu
- Carte Stats : métriques (projets, certs, expérience)
- Carte Contact : liens + formulaire
- Carte Localisation : Niamey, Niger + dispo
- Carte Thème/Langue : toggle

Pages dédiées : /projets (grille complète), /a-propos, /services, /contact, 404.

## Design system
- Tailwind CSS + DaisyUI (thèmes: light, dark, dracula, synthwave, cyberpunk)
- Couleurs : palette vive (violet/rose/cyan) sur fond sombre, light mode pastel
- Icônes : lucide-react + Material Symbols
- Typographie : Inter (sans) + JetBrains Mono (data), display audacieux
- Coins arrondis (DaisyUI radius), ombres douces (elevation)
- Animations : motion/react (stagger, spring, hover tilt), respect reduced-motion

## 3D
- Cube rotatif dans le hero (CSS 3D)
- Tilt 3D sur les cartes bento au hover
- Parallax léger sur le fond

## SEO (max)
- Meta title/desc uniques par page/langue
- OG + Twitter Card, image OG 1200x630
- JSON-LD: Person, ProfilePage, BreadcrumbList, ItemList
- Sitemap + robots.txt
- Canonical + hreflang
- Alt text, lazy loading, code splitting, prefetch
- Lighthouse 90+

## i18n
- FR/EN conservés, copy reformulé dans les deux langues
- Meta/SEO traduits

## Couche contenu (backend)
- src/lib/content.ts : getters async avec fallback statique → API
- VITE_API_URL pointe vers le backend ASP.NET

## Texte / copy
- Reformulé pour vendre : verbes d'action, résultats, chiffres
- Ton professionnel mais créatif

## Approbation
En attente de validation par Koffi.