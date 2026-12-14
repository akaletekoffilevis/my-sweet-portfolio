# API Endpoints utilisés par le front public

Le front public (`frontend/`) consomme uniquement les endpoints **publics** de l'API
(`backend/`, port `5080` par défaut). Aucune donnée n'est stockée côté front ;
tout passe par l'API.

Base URL : `VITE_API_URL` (défaut `http://localhost:5080`)

## Endpoints publics

### `GET /api/health`
Vérifie que l'API est en ligne.

**Réponse** : `{ "status": "ok", "time": "..." }`

### `GET /api/settings`
Récupère les réglages publics du site.

**Réponse** :
```json
{
  "activeDesign": "playful",
  "defaultLang": "fr",
  "siteTitle": "Koffi Lévis AKALETE — Développeur Full Stack Junior",
  "updatedAt": "2026-12-14T..."
}
```

### `GET /api/content/{lang}`
Récupère le contenu du portfolio pour une langue (`fr` ou `en`).

**Paramètres** : `lang` ∈ { `fr`, `en` }

**Réponse** : document complet (profil, compétences, projets, certifications, services, parcours, méthode, soft skills, textes UI).

### `POST /api/messages`
Envoie un message depuis le formulaire de contact.

**Corps** :
```json
{
  "name": "string",
  "email": "string",
  "subject": "string (optionnel)",
  "whatsapp": "string (optionnel)",
  "message": "string",
  "_hp": "string (honeypot, doit rester vide)",
  "_ts": "number (timestamp)"
}
```

**Réponse** : `{ "success": true, "message": "..." }`

## Flux de données

1. Au chargement, le front appelle `GET /api/settings` puis `GET /api/content/{lang}`.
2. Le design actif (`activeDesign`) détermine le layout affiché.
3. Le contenu est rechargé quand la langue change.
4. Les messages sont envoyés via `POST /api/messages`.
5. Le front interroge `GET /api/settings` toutes les 6 s pour détecter un changement de design (live sync).

## Fichiers uploadés

Les avatars, CV et certificats sont uploadés via l'API (`POST /api/admin/uploads`) et servis via `GET /api/uploads/{id}`. Le front ne stocke rien localement.
EOF