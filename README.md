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
├── docs/              # Documentation
└── README.md
```

## Liens

- **Site public** : https://akaletekoffilevis.vercel.app

## Développement local

```bash
cd frontend && npm install && npm run dev
```

## Build & déploiement

```bash
cd frontend
npm run build        # tsc + vite build → dist/
```

Déployé sur Vercel (root: `.`, build: `npm run build`, output: `dist`).

## Licence

© 2026 Koffi Lévis AKALETE. Tous droits réservés.
EOF