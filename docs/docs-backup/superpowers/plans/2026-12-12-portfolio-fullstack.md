# Plan: Portfolio Full-Stack (React + ASP.NET)

## Goal
Construire un portfolio full-stack : frontend React+Vite+Tailwind (léger, SEO, animé) et backend ASP.NET Web API (CRUD, SQLite dev / SQL Server prod, admin dashboard Tailwind sans auth, Google login optionnel).

## Global Constraints
- Frontend: React 19 + Vite + Tailwind v4, TypeScript, i18n FR/EN, thèmes sombre/clair
- Backend: ASP.NET Core 10, EF Core (SQLite dev, SQL Server prod), minimal APIs, OpenAPI
- Admin: Tailwind (pas DaisyUI), sidebar dashboard, sans auth (dev), Google login optionnel (prod)
- Pas de Next.js, pas de DaisyUI sur l'admin
- Frontend léger, rapide, SEO max
- Animations + 3D (CSS 3D, motion)

## Tasks

### Task 1: Backend - Entités + DbContext + CRUD endpoints (DONE)
Already implemented in PortfolioBackend. Verify build + run.

### Task 2: Backend - Admin dashboard with sidebar (DONE)
Already implemented. Verify rendering.

### Task 3: Frontend - Scaffold + Tailwind + structure de base
Create pages (Home, Projects, About, Contact, 404), routing, i18n FR/EN, theme toggle, SEO (usePageSEO).

### Task 4: Frontend - Design bento grid + animations + 3D
Bento grid home, DaisyUI/Tailwind, 3D cube hero, scroll animations, hover tilt.

### Task 5: Frontend - Content layer + API integration
Wire content.ts to backend API with fallback, loading states.

### Task 6: Backend - Google OAuth (optionnel)
Add Google auth, protect admin routes, allowed emails.

### Task 7: Final review + deploy prep
Verify both projects, push, prepare deploy (Vercel + MonsterASP).

## Notes
- Two separate folders on desktop: PortfolioFrontend, PortfolioBackend
- Original portfolio repo (my-sweet-portfolio) reset to b631974
- Backend port 5000, frontend port 5173