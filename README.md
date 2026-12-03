# Ukashatu Abdullahi: portfolio

Personal site of a full-stack software engineer focused on backend and financial systems,
with a private admin for managing its content.
Design direction: **"Signal Path"** (see `docs/portfolio-design-direction.md`).

## Stack

- Next.js 16 (App Router, Cache Components) and React 19, in strict TypeScript.
- Tailwind CSS 4.
- PostgreSQL through Prisma 7.
- zod for validation, Vitest for tests.
- Lucide for interface icons and Simple Icons for technology marks.

## Run it locally

You need Node 20+ and Docker (for the local database).

```bash
npm install                 # also generates the Prisma client
cp .env.example .env.local  # local defaults; fill in GitHub values to use the admin
npm run db:up               # PostgreSQL 17 on 127.0.0.1:5434 (Docker container "ukashatu-portfolio-db")
npm run db:migrate          # create the tables
npm run db:seed             # load the content files into the database
npm run dev                 # http://localhost:3000
```

Without `DATABASE_URL`, or with an empty database, the site renders from the content files in
`src/content/`. The admin needs the database.

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run check` | Type-check, lint and production build |
| `npm test` | Unit tests (schemas, content round trip, auth helpers, proxy) |
| `npm run build && npm start` | Production build and server |
| `npm run db:seed -- --reset` | Replace **all** database content with the files (admin edits are lost) |
| `npm run db:studio` | Browse the database |
| `npm run db:deploy` | Apply migrations in production |

## The admin (`/admin`)

The admin manages nearly everything on the site:
- **Profile:** name, role, hero and About text, résumé link, portrait.
- **Projects:** every case-study field. This covers technologies, the problems solved and their evidence, decisions, testing, deployment, the architecture diagram (as JSON) and images. Projects can also be published, featured, reordered and deleted.
- **Experience:** organisations and their roles.
- **Lists:** focus areas, "How I work" principles, education, certifications and contact links.
- **Activity:** a log of every change and sign-in.

A save appears on the public site within a few seconds. Sections with an empty list are hidden.

These stay in code by design:
- the technology registry (`src/lib/tech.ts`, names and logos);
- the project categories (`src/content/categories.ts`);
- the navigation;
- the hero diagram.

Images are paths to files in `public/`; there is no upload yet.

### Security model

- **Sign-in:** GitHub OAuth. Only numeric GitHub user IDs listed in `ADMIN_GITHUB_IDS` get in, and removing an ID revokes access on the next request. No GitHub scopes are requested, and the access token is revoked as soon as the user's ID has been read.
- **Sessions:** a random 256-bit token in an httpOnly, SameSite=Lax cookie. It uses the `__Host-` prefix over HTTPS. Only a SHA-256 hash is stored, sessions expire after 12 hours, and signing out deletes the session.
- **Access checks:** `src/proxy.ts` redirects requests that have no session cookie. That is only a fast path: every admin page and server action calls `requireAdmin()`, which checks the session in the database.
- **Validation:** every write is validated with the same zod schemas as the seed (`src/lib/content/schema.ts`), runs in a transaction and is written to the audit log.
- **Privacy:** admin responses send `X-Robots-Tag: noindex` and `Cache-Control: private, no-store`. `/admin` is not listed in `robots.txt` or the sitemap.

### Setting up sign-in

1. On GitHub, go to **Settings → Developer settings → OAuth Apps → New OAuth App**.
   - Homepage URL: your site, e.g. `https://example.com`.
   - Authorization callback URL: `https://example.com/admin/auth/callback`.
   - For local use, create a second app with `http://localhost:3000` and `http://localhost:3000/admin/auth/callback`.
2. Copy the client ID, then generate a client secret.
3. Find your numeric user ID with `curl https://api.github.com/users/<your-username>` (the `id` field).
4. Set `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` and `ADMIN_GITHUB_IDS` in `.env.local` locally, or in your host's environment variables.

For local testing without GitHub, `npm run admin:dev-session -- <github-id>` prints a two-hour session token:
- Use it as the `admin_session` cookie on `http://localhost`.
- Start the app with that ID in `ADMIN_GITHUB_IDS`.
- The script refuses to run against a database that isn't on this machine.

## Deploying (Vercel and Neon, for example)

1. Create a PostgreSQL database (Neon, Supabase, RDS…) and copy its connection string.
2. Set these in the host's environment:
   - `DATABASE_URL`;
   - `NEXT_PUBLIC_SITE_URL` (the public origin, used for canonical URLs, the sitemap and share images);
   - `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` from the production OAuth app;
   - `ADMIN_GITHUB_IDS`.
3. Create the tables and load the content once, from your machine:
   `DATABASE_URL=<production url> npm run db:deploy`, then the same with `npm run db:seed`.
4. Deploy. Later schema changes ship as migrations (`npm run db:migrate` locally, `db:deploy` in production).

Never commit `.env.local` or any real credentials; `.env.example` holds placeholders only.

## Layout

```
prisma/           schema, migrations, seed
scripts/          admin-dev-session (local testing only)
src/
  app/(site)/     public pages, share images
  app/admin/      admin: sign-in, OAuth routes, server actions, (panel) pages
  components/
    admin/        admin forms and toolkit
    diagram/      system-diagram renderer
    layout/       header, mobile menu, footer, section shell
    projects/     catalogue and case study
    sections/     home page sections
    ui/           shared controls
  content/        content files: the seed, and the fallback when there is no database
  lib/auth/       sessions, GitHub OAuth, requireAdmin
  lib/content/    schemas, repository, mappers, cached site snapshot
  proxy.ts        admin redirect and noindex headers
```

## Design rules worth knowing

- **Colour is semantic.** Amber (`act`) marks things you can act on, and blue (`data`) is data flow. Only token colours exist in Tailwind (`--color-*: initial`).
- **Dark is the default theme.** The visitor's choice is stored in `localStorage` under `theme`.
- **Motion is CSS-only.** Scroll reveals and the hero trace are both skipped under reduced motion.
- **No invented numbers.** Every claim on the site must be backed by real work. That rule applies to admin edits too.
