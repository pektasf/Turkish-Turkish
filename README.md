# Türkçe Akademi

**VS Code / Codex handoff:** Start with [START_HERE.md](START_HERE.md). The current product architecture is [the canonical product design](docs/PRODUCT_ARCHITECTURE_CANONICAL.md); older roadmap documents are historical context.

An English-guided Turkish learning platform built with React, Vite, Express, tRPC, Drizzle, and MySQL. Turkish is the language being learned; the learner interface and instructions are English-first.

## Preview on Windows

Open PowerShell in the folder that contains `package.json` (the inner `Turkish-Turkish-main` folder if the GitHub download created a nested folder), then run:

```powershell
corepack pnpm install --frozen-lockfile
corepack pnpm dev:static
```

Open <http://localhost:3000>. Keep the terminal open while using the preview; press `Ctrl+C` to stop it. If the command cannot find `package.json`, move into the inner project folder first. `dev:static` is a front-end preview and does not connect to the production database or payment services.

To create a static build for a static host:

```powershell
corepack pnpm build:static
```

The generated site is in `dist/public`. The host must serve `index.html` for application routes so links such as `/mufredat` continue to load.

## Full-stack development

The full Express/tRPC application needs the environment variables in `.env` and a configured MySQL database. The current source snapshot has no `.env.example`; the Codex A00 audit must verify required configuration from server source and produce a safe example when authorized. Keep real credentials out of source control. The existing `dev` script uses a POSIX-style assignment and must be checked for Windows compatibility before running it on PowerShell. Once the environment and launcher are configured, the intended full-stack command is:

```powershell
corepack pnpm dev
```

The app uses the configured database for sign-in, saved progress, profile data, class channels, and enquiries. Do not treat the static preview as proof that those server features or an external identity provider are configured.

## Main routes

| Route | Purpose |
|---|---|
| `/` | Landing page and free sample lesson |
| `/dersler` | Course and level catalogue |
| `/seviye-testi` | Placement and skill checks |
| `/ogrenme` | A1 learning path and lesson player |
| `/mufredat` | Curriculum overview |
| `/notlar` | Learning notes |
| `/yazma`, `/konusma` | Writing and speaking practice |
| `/uyelik` | Membership and service options |
| `/topluluk` | Community information and member class channels |
| `/soru-cevap` | Learning FAQ |
| `/ogrenci-paneli`, `/profil` | Signed-in learning and account pages |
| `/yonetim` | Teacher/operator view for enquiries and placement results |
| `/moderasyon` | Report queue for authorized class moderators |

## Current product boundary

Free learning and the A1 sample path are available in the front end. Member progress, profiles, class channels, reports, blocks, and moderator decisions require the configured backend and suitable account permissions. Membership and club pages explain the planned offers; they do not take payment or reserve a seat. There is no payment-provider checkout, recurring billing, cancellation/refund flow, public club schedule, or booking confirmation yet. A plan or entitlement record in the database is not itself a working checkout.

## Validation commands

```powershell
corepack pnpm check
corepack pnpm build:static
```

With the static preview already running in another terminal, verify all browser routes:

```powershell
corepack pnpm smoke:static
```

`pnpm smoke:routes` also checks `/api/health` and is for the full-stack server, not `dev:static`.

Architecture, product decisions, and launch gaps are documented in [`docs/PROJECT_EXECUTION_PLAN.md`](docs/PROJECT_EXECUTION_PLAN.md), [`docs/COMMERCE_AND_COMMUNITY_READINESS.md`](docs/COMMERCE_AND_COMMUNITY_READINESS.md), and [`docs/IMPLEMENTATION_STATUS.md`](docs/IMPLEMENTATION_STATUS.md).
