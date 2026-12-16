# JobsInc - plateforme web

Application web JobsInc (emploi, employabilité, communauté) construite avec **Next.js 16 (App Router) + React 19 + TypeScript**.

Le projet est une application **full-stack** :
- interface (Server/Client Components) dans `src/app` et `src/features` ;
- API (Route Handlers) dans `src/app/api` ;
- base PostgreSQL (Neon) via Prisma (`prisma/schema.prisma`, client généré dans `src/generated/prisma`) ;
- authentification par session (cookie httpOnly, jeton hashé en base) avec rôles `CANDIDATE`, `COMPANY`, `ADMIN`.

## Démarrer

Prérequis : Node.js **>= 20.9** (voir `.nvmrc`, Node 22 recommandé) et une base PostgreSQL.

```bash
npm ci
cp .env.example .env.local   # puis renseigner DATABASE_URL / DATABASE_URL_UNPOOLED
npx prisma generate
npm run dev                  # http://localhost:3000
```

Scripts utiles :

```bash
npm run dev          # serveur de développement
npm run build        # build de production
npm start            # serveur de production
npm run lint         # ESLint
npm run typecheck    # TypeScript (tsc --noEmit)
npm run test         # tests (node --test + tsx)
npm run format       # formatage Prettier (src)
npm run format:check # vérification du formatage
npm run check        # lint + typecheck + test + build
```

> Évitez de placer le projet dans un dossier synchronisé (OneDrive/Dropbox) : cela peut verrouiller `.next`/`node_modules` sous Windows. Ne lancez pas `next build` pendant qu'un `next dev` tourne sur le même dossier.

## Configuration (env)

Voir `.env.example` :

- `DATABASE_URL` : connexion PostgreSQL (pooler Neon recommandé en prod).
- `DATABASE_URL_UNPOOLED` : connexion directe (migrations Prisma).
- `NEXT_PUBLIC_APP_URL` (optionnel) : URL publique (liens de réinitialisation de mot de passe).

## Architecture

```
src/
  app/                       Routes (fines : metadata + composition)
    (home)/                  /                    (accueil public)
    (visitor)/               pages publiques (offres, employabilité, communauté, auth)
    candidat/                espace candidat      (protégé, rôle CANDIDATE)
    entreprise/              espace entreprise    (protégé, rôle COMPANY vérifié)
    admin/                   back-office admin    (protégé, rôle ADMIN) + /admin/connexion
    api/                     Route Handlers (auth, offers, applications, posts, activities, profile, admin)
  features/<domaine>/        Vues métier (pages/composants par domaine)
  components/
    ui/                      Composants UI réutilisables
    layout/                  En-têtes, pieds de page, shells, sidebars
  lib/
    routes.ts                Routes centralisées
    navigation.ts            Menus / état actif
    auth/                    Session, guards, tokens, types
    api/                     Helpers API (réponses, CSRF/origin, rate limit, erreurs)
    validation/              Schémas Zod
    db.ts                    Client Prisma
  styles/                    tokens.css, base.css, components.css, layout.css
  proxy.ts                   Garde de premier niveau (cookie de session sur espaces privés)
prisma/
  schema.prisma              Modèle de données
```

Principes :
- **Routes centralisées** dans `src/lib/routes.ts` (liens/pages/API cohérents).
- **Garde d'accès** côté serveur : proxy (présence cookie) + layouts (`requireUser`) + API (`requireApiSession` / `requireVerifiedCompany`).
- **Validation** des entrées API avec Zod ; mutations protégées par vérification d'origine (same-origin) et rate limiting.
- **Design tokens** via variables CSS (`src/styles/tokens.css`).

## Domaines fonctionnels

- **Public** : accueil, liste/détail d'offres, employabilité, communauté, inscription/connexion, réinitialisation de mot de passe.
- **Candidat** : tableau de bord, candidatures, activités, profil, publication.
- **Entreprise** : inscription avec NINEA (dossier en attente puis vérifié par l'admin), publication d'offres/activités, suivi des candidatures.
- **Admin** : validation des entreprises, gestion utilisateurs/offres/activités, modération communauté, paramètres.

## Sécurité (état actuel)

- Sessions httpOnly (hash SHA-256 en base, expiration, révocation), mots de passe hashés (`bcryptjs`).
- Contrôles de rôle/statut côté serveur (middleware + layouts + API).
- En-têtes de sécurité dans `next.config.mjs` (CSP, HSTS en production, X-Frame-Options, nosniff, Referrer/Permissions-Policy).
- Mutations API : contrôle same-origin + rate limiting ; réponses sensibles en `no-store`.
- La CSP autorise encore `'unsafe-inline'` (scripts/styles inline Next.js) : à durcir (nonce) avant exposition production à fort risque.

## Qualité

- CI GitHub Actions (`.github/workflows/ci.yml`) : lint, format check, typecheck, tests, build.
- `npm run check` exécute lint + typecheck + test + build en local.
- Tests unitaires Node (`node --test` + `tsx`) sur les utilitaires critiques (format, routes, validation, helpers API).

## Notes

- Le détail d'une offre est servi par la route dynamique `/offres/[id]`.
- Le client Prisma est généré dans `src/generated/prisma`.
- Le rate limit API est en mémoire (adapté à une instance Node unique) ; prévoir un store partagé (Redis) pour du multi-instance.
