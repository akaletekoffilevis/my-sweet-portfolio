# Portfolio Admin

Back-office d'administration du portfolio. Interface neutre et professionnelle
pour gérer le contenu (FR/EN), la boîte de réception des messages, le design du
site public et les paramètres généraux.

## Stack

- Vite + React 19 + TypeScript (strict)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router
- Lucide React pour les icônes
- Client API centralisé dans `src/lib/api.ts`, types partagés dans `src/types.ts`

## Prérequis

- Node.js 20 ou plus
- L'API ASP.NET Core démarrée sur `http://localhost:5080`
- Le site public sur `http://localhost:5173` (pour les liens de prévisualisation)

## Démarrage

```bash
npm install
copy .env.example .env   # Windows
# cp .env.example .env   # macOS / Linux
npm run dev
```

L'administration est disponible sur **http://localhost:5174**.

### Identifiants de démonstration (seed API)

- **E-mail :** `admin@portfolio.local`
- **Mot de passe :** `ChangeMe123!`

## Variables d'environnement

| Variable | Valeur par défaut | Description |
| --- | --- | --- |
| `VITE_API_URL` | `http://localhost:5080` | Base de l'API ASP.NET Core |
| `VITE_PUBLIC_SITE_URL` | `http://localhost:5173` | Site public, utilisé pour les liens « Voir / Prévisualiser » |

Le fichier `.env.example` contient les valeurs de développement.

## Scripts

```bash
npm run dev      # serveur de développement sur le port 5174
npm run build    # vérification TypeScript (tsc -b) + build Vite
npm run preview  # prévisualisation du build sur le port 5174
npm run lint     # oxlint
```

## Pages

| Route | Écran | Contenu |
| --- | --- | --- |
| `/login` | Connexion | E-mail, mot de passe, gestion des erreurs |
| `/` | Tableau de bord | Statistiques, design actif, accès rapides, messages récents |
| `/contenu` | Contenu | Sélecteur FR/EN, onglets de sections, formulaires et éditeurs JSON |
| `/messages` | Messages | Tableau paginé, filtres, détail, statuts et suppression |
| `/apparence` | Apparence | Design A — Éditorial / Design B — Playful, application et aperçu |
| `/parametres` | Paramètres | Langue par défaut, titre du site, API, session |

Toutes les routes (hors `/login`) sont protégées : sans session valide, la
redirection vers la connexion conserve l'URL demandée.

## Fonctionnement

### Authentification

- `POST /api/auth/login`, puis stockage de `{ token, expiresAt, user }` dans
  `localStorage` (clé `portfolio-admin.session`).
- Le jeton est envoyé en `Authorization: Bearer …` sur les routes admin.
- Une réponse `401` efface la session et renvoie vers la page de connexion.
- Les erreurs API (`ProblemDetails`) sont affichées avec leur message
  (`detail`, sinon `title`).

### Contenu

- Langue FR/EN indépendante par onglet de travail.
- Profil : formulaire structuré (nom, titre, localisation, bio, téléphone,
  e-mail, GitHub, LinkedIn, WhatsApp, avatar).
- Sections JSON : Compétences, Projets, Services, Certifications, Parcours,
  Méthode, Soft skills, Textes UI. Chaque éditeur valide le JSON, affiche le
  nombre d'éléments et propose formatage / réinitialisation.
- JSON brut : objet complet (sans `lang` ni `updatedAt`), utile notamment pour
  les témoignages et les articles.
- Enregistrement global : `PUT /api/admin/content/{lang}`, puis rechargement
  depuis l'API. Les modifications non enregistrées sont signalées et un
  avertissement s'affiche avant de changer de langue ou de recharger.

### Messages

- Liste paginée (`page`, `pageSize`) et filtre par statut (`new`, `read`,
  `archived`).
- Détail en fenêtre modale accessible (focus piégé, fermeture par `Échap`).
- Marquer comme lu, archiver / désarchiver, supprimer avec confirmation.

### Apparence

- Deux designs : **A — Éditorial** et **B — Playful**, avec aperçu textuel.
- Application via `PUT /api/admin/settings` en conservant la langue par défaut
  et le titre du site.
- Liens de prévisualisation : `http://localhost:5173?design=editorial` ou
  `?design=playful`.

## Structure

```text
src/
  components/     # layout, dialogues, formulaires, composants UI
  context/        # AuthProvider et hook useAuth
  lib/            # api, session, contenu, messages, formats, designs
  pages/          # Login, Dashboard, Contenu, Messages, Apparence, Paramètres
  types.ts        # types partagés avec le contrat API
  App.tsx         # routes et protection
```

## Accessibilité

- Libellés associés aux champs, erreurs annoncées (`role="alert"`).
- Navigation clavier : sidebar, onglets (flèches / Home / End), dialogues avec
  piège de focus et fermeture par `Échap`.
- Lien d'évitement « Aller au contenu principal », focus visibles, contrastes
  neutres.
