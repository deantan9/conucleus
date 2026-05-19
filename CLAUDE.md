# CoNucleus

Passive health monitoring system for aging parents. A child (caregiver) registers on the website, enters parent details, generates a join code. The parent downloads the Android app, enters the code, links their smartwatch, and the app auto-syncs health data. Child receives weekly email summaries.

## Workspace Structure

```
web/mvp-web/                  — Next.js 15 (App Router) + React 19, deployed to www.conucleus.com
mobile/mvp-mobile/            — Expo SDK 55+ with Expo Router, Android only
```

### web/mvp-web/ layout

```
app/
  layout.tsx                  — Root layout, wraps everything in ClerkProvider
  page.tsx                    — Landing page
  globals.css                 — Tailwind v4 import
middleware.ts                 — Clerk route protection
lib/
  db.ts                       — Prisma singleton with Accelerate extension
  auth.ts                     — getAuthenticatedUser() helper
  email.ts                    — Resend client + sendJoinCodeEmail()
  generated/prisma/client/    — Auto-generated (gitignored, run db:generate)
prisma/
  schema.prisma               — Family + HealthData models
.env.local.example            — All required env vars (copy to .env.local)
```

## Stack

| Layer | Choice |
|---|---|
| Web framework | Next.js 16 (App Router), React 19 |
| Mobile | Expo SDK 55+, Expo Router, Android only |
| Database | Prisma Postgres Cloud via `prisma+postgres://` (Prisma Accelerate) |
| Auth | Clerk — web uses cookies, mobile uses Bearer JWT |
| Email | Resend |
| UI | shadcn/ui + Tailwind CSS v4 |
| Language | TypeScript strict mode throughout |

## Coding Conventions

- Import Prisma client from `@/lib/db`, types from `@/lib/generated/prisma/client`
- Auth in API routes via `getAuthenticatedUser()` from `@/lib/auth`
- Use `Prisma.JsonNull` for nullable JSON fields
- shadcn/ui components only — no custom component library

## Critical Notes

- **Mobile must use `https://www.conucleus.com`** (www prefix required) — bare domain strips Authorization headers
- Dev and prod share the same database instance

## What's Built (April 2026)

**Web (`web/mvp-web/`)**
- Landing page
- Clerk auth
- 5-step onboarding wizard
- `/done` page
- All API routes
- Prisma schema
- Resend email (join codes)

**Mobile (`mobile/mvp-mobile/`)**
- Clerk auth
- Health Connect integration: Steps, Sleep, Heart Rate, SpO2, Calories, Distance, Respiratory Rate, Body Temperature
- My Day screen

## What's Next

- Weekly email digest cron job (content + formatting)
- End-to-end testing of join-family flow
- Caregiver dashboard (post-MVP)

## MVP Constraints

- 1:1 family — one child, one parent
- Email-only insights, no web dashboard
- Android only
