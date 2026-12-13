# Design — Portfolio V2 : deux fronts publics + admin + API

**Date** : 2026-12-13
**Branche** : `feat/portfolio-v2` (créée depuis `temp-backup`)
**Statut** : implémenté (squelette fonctionnel), designs admin à venir

## Intent & Why

Refondre le portfolio de Koffi Lévis Akalete autour de trois briques :

1. un **front public** React avec **deux directions artistiques switchables** ;
2. un **back-office admin** React qui pilote le contenu, les messages et le design actif ;
3. une **API ASP.NET Core** qui sert le contenu bilingue et persiste les réglages.

Le contenu existant (profil, compétences, projets, services, certifications, parcours,
méthode, soft skills, textes FR/EN) est conservé et centralisé dans un fichier unique.

## Les deux designs

| ID | Nom | Référence | Ton |
|---|---|---|---|
| `editorial` | **Design A — Éditorial** | `Landing-LTR.png` | one-page corporate, fond crème/rose saumon, accents corail, photo, sections About / Services / Portfolio / Skills / Témoignages / Blog / Contact |
| `playful` | **Design B — Playful** | `3.png` et `3 3.png` | scrapbook ludique, fond crème, bleu pastel, surlignage jaune, étoiles, bordures noires, grilles 2×2 |

Le design A est pensé desktop-first, le design B mobile-first, mais **les deux sont
responsive**. Le contenu affiché est le même ; seuls la mise en scène, la typographie,
les couleurs et les composants changent.

### Bascule

- Le design actif est un **réglage global** stocké côté API (`settings.activeDesign`).
- L'admin peut basculer `editorial` ↔ `playful` en un clic.
- Le front public lit le réglage au chargement, avec fallback local et override de
  prévisualisation `?design=editorial|playful`.
- Aucun mélange : la bascule change le layout complet, pas seulement les couleurs.

## Architecture

```
C:\Users\hp\Desktop\
├── portfolio-api\          ASP.NET Core 10 Minimal API + EF Core SQLite + JWT + OpenAPI
├── portfolio-admin\        React + Vite + TypeScript + Tailwind (back-office)
└── my-sweet-portfolio\     dépôt git (branche feat/portfolio-v2)
    ├── content\portfolio.json        source de vérité du contenu (FR/EN)
    ├── docs\PORTFOLIO-CONTENT.md     vue lisible du contenu
    └── frontend\                     front public React + Vite + Tailwind
```

L'ancienne app à la racine du dépôt reste intacte sur la branche comme référence ;
le nouveau front vit dans `frontend/`.

### API — `portfolio-api`

- **Stack** : ASP.NET Core 10, Minimal APIs, EF Core + SQLite, JWT Bearer, OpenAPI natif.
- **Port** : `5080`. CORS : `localhost:5173` (public) et `5174` (admin).
- **Tables** : `ContentDocuments` (langue + JSON), `Settings` (clé/valeur),
  `Messages`, `AdminUsers`.
- **Endpoints publics** :
  - `GET /api/health`
  - `GET /api/content/{lang}` (`fr` | `en`)
  - `GET /api/settings` → `{ activeDesign, defaultLang, updatedAt }`
  - `POST /api/messages`
- **Endpoints admin** (Bearer JWT) :
  - `POST /api/auth/login`
  - `GET /api/admin/content/{lang}` / `PUT /api/admin/content/{lang}`
  - `PUT /api/admin/settings`
  - `GET /api/admin/messages`, `PATCH /api/admin/messages/{id}`, `DELETE /api/admin/messages/{id}`
- **Seed** : contenu depuis `content/portfolio.json`, admin par défaut
  (`admin@portfolio.local` / `ChangeMe123!`, surchargé par configuration), réglage
  `activeDesign = editorial`.
- **Erreurs** : ProblemDetails, validation des DTOs, réponses typées `Results<T>`.

### Admin — `portfolio-admin`

- React + Vite + TypeScript + Tailwind, React Router, client fetch typé.
- Pages : connexion, tableau de bord, contenu (profil, compétences, projets,
  services, certifications, parcours), messages, apparence (switch Design A/B),
  paramètres.
- Le design de l'admin suivra les maquettes fournies ultérieurement ; le squelette
  actuel est volontairement neutre et fonctionnel.
- Auth : JWT stocké en `localStorage`, intercepteur 401 → retour login.

### Front public — `frontend`

- React 19 + Vite + TypeScript + Tailwind v4 + React Router + Motion + lucide-react.
- `src/designs/editorial/` et `src/designs/playful/` : deux implémentations complètes
  des sections (nav, hero, services, projets, témoignages, CTA, footer).
- `src/designs/registry.tsx` : résolution du design actif (API → URL → fallback).
- `src/lib/api.ts` : `getContent(lang)`, `getSettings()`, `sendMessage()` avec
  fallback sur `src/content/portfolio.json` si l'API est indisponible.
- i18n FR/EN conservé ; textes d'interface dans le contenu JSON.
- Accessibilité : contrastes, focus visibles, `prefers-reduced-motion`, navigation
  clavier, alt text.
- SEO : titres/descriptions par page, Open Graph, JSON-LD `Person`.

## Décisions prises

| Décision | Choix | Raison |
|---|---|---|
| Base de la branche | `temp-backup` | demandé explicitement |
| Nom de branche | `feat/portfolio-v2` | lisible et conventionnel |
| Emplacement du contenu | `content/portfolio.json` + doc générée | une seule source de vérité, exploitable par l'API et l'admin |
| API | ASP.NET Core 10 + EF Core SQLite | compétences cibles de Koffi, simple à lancer localement |
| Auth | JWT + admin seedé | suffisant pour un back-office mono-utilisateur |
| Switch design | réglage global en base | demandé : « switchable depuis admin » |
| Design par défaut | `editorial` | plus corporate pour un recruteur ; bascule immédiate possible |
| Front public | projet séparé `frontend/` | isole la refonte de l'ancienne app, facilite le déploiement |

## Non-goals (cette étape)

- Pas de migration complète des 18 projets vers une nouvelle base éditoriale : le
  contenu existant est repris tel quel.
- Pas de refonte visuelle de l'admin avant réception des maquettes admin.
- Pas de déploiement production (Vercel/.NET) dans cette étape.
- Pas de gestion multi-utilisateurs ni de rôles avancés.

## Risques & points ouverts

- Les maquettes fournies sont des templates génériques (Sarah Jones / znis) : le
  contenu et la photo de Koffi doivent remplacer les placeholders.
- L'API .NET ne se déploie pas sur Vercel telle quelle ; il faudra choisir un hôte
  (Render, Railway, Azure, Fly.io) ou garder l'API séparée.
- Les visuels de projets et certifications devront être recopiés dans le front public.
- Le design B est fourni en maquettes mobiles ; le desktop sera une adaptation
  raisonnée (grilles élargies, mêmes composants).

## Prochaines étapes

1. Recevoir les maquettes de l'admin et refondre `portfolio-admin`.
2. Affiner les deux designs publics avec les retours de Koffi.
3. Brancher l'envoi d'email du formulaire de contact (SMTP ou service transactionnel).
4. Déployer l'API et les deux fronts, configurer les domaines et le SEO.
