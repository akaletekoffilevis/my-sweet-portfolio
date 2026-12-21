# Portfolio — Koffi Lévis AKALETE

Portfolio professionnel de Koffi Lévis AKALETE, développeur Full Stack Junior.

## Structure

```
/
├── frontend/          # Site public (React + Vite + Tailwind) — déployé sur Vercel
│   ├── src/           # Code source React
│   ├── public/        # Assets statiques (images, CV, favicon, robots.txt, sitemap.xml)
│   └── package.json   # Scripts: dev, build, lint, preview
├── content/           # Contenu centralisé (FR/EN) — source de vérité
├── docs/              # Documentation (API, design)
├── .gitignore
├── vercel.json        # Config SPA pour Vercel
└── README.md
```

## Liens

- **Front** : https://akaletekoffilevis.vercel.app
- **Admin** : https://akalete-admin.vercel.app (dépôt séparé)
- **API** : https://akaletekoffilevis.doasp.net (dépôt séparé)

## Développement local

```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

## Build & déploiement

```bash
cd frontend
npm run build        # tsc + vite build → dist/
```

Déployé sur Vercel (root: `.`, build: `npm run build`, output: `dist`).

## Contenu

Le contenu est centralisé dans `content/portfolio.json` (FR/EN). Le front charge les données depuis l'API (`VITE_API_URL`).

## Licence

© 2026 Koffi Lévis AKALETE. Tous droits réservés.
EOF