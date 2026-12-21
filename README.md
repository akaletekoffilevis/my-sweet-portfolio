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
├── backend/           # API ASP.NET Core 10 (dépôt séparé)
├── admin/             # Dashboard React (dépôt séparé)
├── docs/              # Documentation (API, design)
└── README.md
```

## Liens

- **Front** : https://akaletekoffilevis.vercel.app
- **Admin** : https://akalete-admin.vercel.app
- **API** : https://akaletekoffilevis.doasp.net

## Développement local

```bash
# Front
cd frontend && npm install && npm run dev

# Admin
cd admin && npm install && npm run dev

# API
cd backend && dotnet run --urls http://localhost:5080
```

## Licence

© 2026 Koffi Lévis AKALETE. Tous droits réservés.
EOF