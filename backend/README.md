# Portfolio API — Koffi Lévis Akalete

API backend du portfolio : contenu bilingue (FR/EN), réglages du site (design / langue / titre),
formulaire de contact, et administration protégée par JWT.

- **Stack** : .NET 10 · Minimal APIs · EF Core + SQLite · JWT Bearer · OpenAPI natif
- **URL locale** : <http://localhost:5080>
- **Documentation OpenAPI (dev)** : <http://localhost:5080/openapi/v1.json>
- **Fronts autorisés (CORS)** : `http://localhost:5173`, `http://localhost:5174` (+ équivalents `127.0.0.1`)

---

## Prérequis

- [.NET SDK 10.0](https://dotnet.microsoft.com/download) (`dotnet --version` → `10.0.x`)
- Aucun serveur de base de données : SQLite est embarqué (`portfolio.db` créé automatiquement).

## Démarrage

```bash
cd C:\Users\hp\Desktop\portfolio-api
dotnet restore
dotnet run
```

Au démarrage, l'API :

1. crée le fichier `portfolio.db` (via `EnsureCreated()`),
2. amorce le contenu FR/EN depuis `Seed/portfolio.json` si la table est vide,
3. crée les réglages `activeDesign=editorial`, `defaultLang=fr`, `siteTitle=Portfolio — Koffi Lévis Akalete`,
4. crée le compte administrateur de démonstration.

Pour repartir de zéro : arrêter l'API et supprimer `portfolio.db` (il sera recréé et re-seedé).

## Identifiants seed

| Email | Mot de passe |
| --- | --- |
| `admin@portfolio.local` | `ChangeMe123!` |

Surchargeables via la configuration `Seed:AdminEmail` / `Seed:AdminPassword` (variables d'environnement
`Seed__AdminEmail`, `Seed__AdminPassword`). **À changer avant tout déploiement.**

---

## Endpoints

| Méthode | Route | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | — | Statut de l'API + heure ISO |
| `GET` | `/api/content/{lang}` | — | Contenu complet (`fr` ou `en`), 404 ProblemDetails si langue inconnue |
| `GET` | `/api/settings` | — | Design actif, langue par défaut, titre du site |
| `POST` | `/api/messages` | — | Envoi d'un message de contact → 201 `{ id, createdAt }` |
| `POST` | `/api/auth/login` | — | Connexion admin → `{ token, expiresAt, user }` |
| `GET` | `/api/admin/content/{lang}` | Bearer | Même payload que le contenu public |
| `PUT` | `/api/admin/content/{lang}` | Bearer | Remplace le contenu d'une langue (structure validée) |
| `PUT` | `/api/admin/settings` | Bearer | Met à jour `activeDesign`, `defaultLang`, `siteTitle` |
| `GET` | `/api/admin/messages` | Bearer | Liste paginée (`?status=&page=1&pageSize=20`) |
| `PATCH` | `/api/admin/messages/{id}` | Bearer | Change le statut (`new` / `read` / `archived`) |
| `DELETE` | `/api/admin/messages/{id}` | Bearer | Supprime un message → 204 |

Toutes les erreurs sont renvoyées en **ProblemDetails** (`application/problem+json`) ; les erreurs de
validation sont des `ValidationProblemDetails` avec un dictionnaire `errors`.

### Exemple — connexion puis appel admin (curl)

```bash
# 1) Connexion
curl -s -X POST http://localhost:5080/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@portfolio.local\",\"password\":\"ChangeMe123!\"}"

# Réponse
# {"token":"eyJhbGciOiJIUzI1NiIs...","expiresAt":"2026-12-13T23:00:00+00:00",
#  "user":{"email":"admin@portfolio.local","displayName":"Administrateur"}}

# 2) Appel protégé
TOKEN="<token renvoyé ci-dessus>"
curl -s http://localhost:5080/api/admin/messages?status=new\&page=1\&pageSize=20 \
  -H "Authorization: Bearer $TOKEN"
```

### Exemple — mise à jour des réglages

```bash
curl -s -X PUT http://localhost:5080/api/admin/settings \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"activeDesign\":\"playful\",\"defaultLang\":\"fr\",\"siteTitle\":\"Portfolio — Koffi Lévis Akalete\"}"
```

### Exemple — envoi d'un message

```bash
curl -s -X POST http://localhost:5080/api/messages \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Awa Diallo\",\"email\":\"awa@example.com\",\"subject\":\"Mission Freelance\",\"whatsapp\":\"+227 90 00 00 00\",\"message\":\"Bonjour, j'aimerais un site vitrine.\"}"
```

---

## Configuration

`appsettings.json` (surchargeable par variables d'environnement, ex. `Jwt__Key`) :

| Clé | Valeur par défaut | Rôle |
| --- | --- | --- |
| `Urls` | `http://localhost:5080` | Adresse d'écoute |
| `ConnectionStrings:Portfolio` | `Data Source=portfolio.db` | Fichier SQLite |
| `Jwt:Issuer` | `PortfolioApi` | Émetteur du jeton |
| `Jwt:Audience` | `PortfolioClients` | Audience du jeton |
| `Jwt:Key` | secret de dev (≥ 32 caractères) | Clé HMAC-SHA256 — **à remplacer en production** |
| `Jwt:ExpiresMinutes` | `480` | Durée de vie du jeton (8 h) |
| `Seed:AdminEmail` | `admin@portfolio.local` | Email du compte initial |
| `Seed:AdminPassword` | `ChangeMe123!` | Mot de passe du compte initial |
| `Cors:AllowedOrigins` | 5173 / 5174 (localhost + 127.0.0.1) | Origines front autorisées |

> La clé `Jwt:Key` est validée au démarrage : l'API refuse de démarrer si elle fait moins de 32 caractères.

---

## Structure du projet

```
PortfolioApi.csproj
Program.cs                 # configuration, DI, pipeline, mapping des endpoints
appsettings.json           # Urls, SQLite, JWT, CORS, seed
Data/PortfolioDbContext.cs # DbContext EF Core + contraintes
Models/                    # ContentDocument, Setting, Message, AdminUser
Dtos/                      # records validés (DataAnnotations)
Endpoints/                 # PublicEndpoints, AuthEndpoints, AdminEndpoints
Services/                  # contenu, réglages, messages, JWT, PBKDF2, validation
Seed/DbInitializer.cs      # EnsureCreated + seed idempotent
Seed/portfolio.json        # copie du contenu source (copié dans le build)
portfolio.db               # créé au premier démarrage (non versionné)
```

### Modèle de données

- `ContentDocument` : `Id`, `Lang` (unique), `Json`, `UpdatedAt`
- `Setting` : `Key` (PK), `Value`, `UpdatedAt`
- `Message` : `Id` (Guid), `Name`, `Email`, `Subject?`, `Whatsapp?`, `Body`, `Status`, `CreatedAt`, `ReadAt?`
- `AdminUser` : `Id`, `Email` (unique), `DisplayName`, `PasswordHash`, `PasswordSalt`, `CreatedAt`

Les mots de passe sont hachés en **PBKDF2-HMAC-SHA256**, 150 000 itérations, sel aléatoire de 16 octets,
comparaison à temps constant (`CryptographicOperations.FixedTimeEquals`). Le hash et le sel ne sont
jamais exposés par l'API.

---

## Déploiement

- Remplacer `Jwt:Key` par un secret fort (≥ 32 caractères) fourni par l'environnement
  (`Jwt__Key`), ainsi que `Seed:AdminPassword`.
- Servir derrière HTTPS (reverse proxy type Nginx / Apache / IIS) : l'API ne gère pas TLS elle-même.
- Publier avec `dotnet publish -c Release -o out`, puis lancer `dotnet PortfolioApi.dll`
  depuis le dossier de publication (veiller à ce que le dossier soit inscriptible pour `portfolio.db`
  ou pointer `ConnectionStrings__Portfolio` vers un chemin persistant).
- `Seed/portfolio.json` est copié dans la sortie de publication (`CopyToOutputDirectory=PreserveNewest`).
- Le schéma est créé par `EnsureCreated()`. Pour faire évoluer le schéma en production, remplacer par
  des migrations EF Core (`dotnet ef migrations add ...`).
- Restreindre `Cors:AllowedOrigins` aux domaines réels des fronts.
- OpenAPI n'est exposé qu'en environnement `Development`.
