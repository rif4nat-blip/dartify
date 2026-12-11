# Dartify: A Dart Tournament System

Dartify moves a dart tournament online, from player registration to final ranking points. It is a mobile-first web app built for a real dart club.

**Live build:** https://dartify-jade.vercel.app
**Project board:** https://github.com/users/rif4nat-blip/projects/1

CSPC1 Final Term, Milestone 4: Working Code Prototype & Presentation (BSIT 3-C)

| Role | Proponent |
| --- | --- |
| Project Manager | Alex Maghanoy |
| System Analyst | Patrick Legaspi |
| Lead Developer | Rifiel John B. Natividad |
| Quality Assurance Leader | Misha-al Muntasil |

## Features

- Player accounts: register, log in, profile, password reset, privacy consent
- Admin creates tournaments with events (open, classified and fixed singles, doubles and team events)
- Single and double elimination (losers bracket 701, first to 1)
- Online and walk-in registration, payment tracking, link a walk-in to an account
- Random scramble draw (classified events pair class A with class B)
- Bracket generation, admin score entry, winners advance automatically
- Ranking points per event (champion 15, runner-up 10, top 3–4 5, top 8 3) and a public leaderboard
- Printable player list, pairing lists and payment checklist
- Row-level security: players see only their own and their team's registrations

## Tech stack

- **Frontend and logic:** Next.js (React, TypeScript, Tailwind CSS), in the `web` folder
- **Database and login:** Supabase (PostgreSQL + Auth + row-level security)
- **Hosting and CI:** Vercel (builds and deploys on every push to `main`)

## Project structure

```
dartify/
├── web/                  Next.js app
│   ├── app/              Pages (admin, dashboard, tournaments, bracket, print, …)
│   ├── components/       Navbar, Footer, Logo and shared UI
│   └── lib/              Supabase client and core logic
└── supabase/
    └── migrations/       Database setup SQL, run in numbered order
```

## Run it locally

Requirements: Node.js 18 or newer, npm, and a Supabase project.

1. Clone the repository:
   ```bash
   git clone https://github.com/rif4nat-blip/dartify.git
   cd dartify/web
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a file named `.env.local` in the `web` folder:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
   Both values are in Supabase → Project Settings → API. Never commit this file.
4. Set up the database: in Supabase, open the **SQL Editor** and run every file in `supabase/migrations` **in numbered order** (01, 02, 03 …).
5. Start the app:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.
6. Register the first account, then make it an admin: in Supabase → Table Editor → `profiles`, set that user's `role` to `admin`.

## Run the tests

```bash
npm test
npm test -- --coverage
```

## Deploy to Vercel

1. Import this GitHub repository into Vercel and set the **Root Directory** to `web`.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel → Project Settings → Environment Variables.
3. Deploy. Every push to `main` redeploys automatically.
4. In Supabase → Authentication → URL Configuration, set the **Site URL** to your Vercel domain so password-reset emails work.
